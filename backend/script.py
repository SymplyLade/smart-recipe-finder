import re
from functools import lru_cache
from pathlib import Path

from pypdf import PdfReader

from app.config import settings


def _data_path() -> Path:
    path = Path((settings.DATA_SOURCE_PATH or "").strip()).expanduser()
    if not str(path):
        raise RuntimeError("DATA_SOURCE_PATH is not set")
    if not path.is_absolute():
        path = Path(__file__).resolve().parent / path
    return path


@lru_cache(maxsize=1)
def load_data() -> list[dict]:
    data_path = _data_path()
    if not data_path.exists():
        raise RuntimeError(f"Data file not found: {data_path}")

    try:
        reader = PdfReader(str(data_path))
        text = "\n".join((page.extract_text() or "") for page in reader.pages)
    except Exception as exc:
        raise RuntimeError(f"Could not read data file {data_path}: {exc}") from exc

    lines = [line.strip() for line in text.splitlines()]
    lines = [line for line in lines if line]

    title_re = re.compile(r"^(\d+)\.\s+(.+)$")
    serves_line_re = re.compile(r"^Serves:\s*", re.IGNORECASE)
    section_re = re.compile(r"PART\s+\w+:\s*(.+?)\s*—?$", re.IGNORECASE)

    title_indexes: list[tuple[int, int, str]] = []
    for idx, line in enumerate(lines):
        m = title_re.match(line)
        if m:
            rid = int(m.group(1))
            name = m.group(2).strip()
            next_line = lines[idx + 1] if idx + 1 < len(lines) else ""
            word_count = len(name.split())
            looks_like_title = (
                len(name) <= 90
                and word_count <= 12
                and not name.endswith(".")
                and "," not in name
                and not re.match(r"^\d+\.\s+", next_line)
            )
            has_serves_nearby = any(serves_line_re.match(lines[j]) for j in range(idx + 1, min(idx + 10, len(lines))))
            has_ingredients_nearby = any(
                lines[j].lower() == "ingredients" for j in range(idx + 1, min(idx + 14, len(lines)))
            )
            if not looks_like_title or not has_serves_nearby or not has_ingredients_nearby:
                continue
            if not has_serves_nearby:
                continue
            title_indexes.append((idx, rid, name))

    if not title_indexes:
        raise RuntimeError("No numbered recipe titles were found in the PDF")

    def find_category(start_index: int) -> str:
        for i in range(start_index, -1, -1):
            m = section_re.search(lines[i])
            if m:
                raw = m.group(1).strip()
                return re.sub(r"\s*RECIPES\s*$", "", raw, flags=re.IGNORECASE).title()
        return "General"

    recipes: list[dict] = []
    seen_ids: set[int] = set()
    for pos, (start, rid, name) in enumerate(title_indexes):
        if rid in seen_ids:
            continue
        end = title_indexes[pos + 1][0] if pos + 1 < len(title_indexes) else len(lines)
        block = lines[start:end]

        category = find_category(start)
        description_parts: list[str] = []
        serves = ""
        prep = ""
        cook = ""
        ingredients: list[str] = []
        steps: list[str] = []

        mode = "head"
        current_step = ""

        for raw_line in block[1:]:
            line = raw_line.strip()
            if not line:
                continue

            if serves_line_re.match(line):
                fields = {}
                for part in [x.strip() for x in line.split("|")]:
                    if ":" not in part:
                        continue
                    k, v = part.split(":", 1)
                    fields[k.strip().lower()] = v.strip()
                serves = fields.get("serves", serves)
                prep = fields.get("prep", prep)
                cook = fields.get("cook", fields.get("cure", cook))
                mode = "after_serves"
                continue

            if line.lower() == "ingredients":
                mode = "ingredients"
                continue

            if line.lower() == "method":
                if current_step:
                    steps.append(current_step.strip())
                    current_step = ""
                mode = "method"
                continue

            if mode in {"head", "after_serves"}:
                description_parts.append(line)
                continue

            if mode == "ingredients":
                if line.startswith("•"):
                    ingredients.append(line.lstrip("•").strip())
                elif ingredients:
                    ingredients[-1] = f"{ingredients[-1]} {line}".strip()
                continue

            if mode == "method":
                step_match = re.match(r"^(\d+)\.\s*(.+)$", line)
                if step_match:
                    if current_step:
                        steps.append(current_step.strip())
                    current_step = step_match.group(2).strip()
                elif current_step:
                    current_step = f"{current_step} {line}".strip()

        if current_step:
            steps.append(current_step.strip())

        description = " ".join(description_parts).strip()
        recipe_type = _infer_type(name=name, description=description)

        recipes.append(
            {
                "id": rid,
                "name": name,
                "category": category,
                "type": recipe_type,
                "description": description,
                "serves": serves or "N/A",
                "prep": prep or "N/A",
                "cook": cook or "N/A",
                "ingredients": ingredients,
                "steps": steps,
            }
        )
        seen_ids.add(rid)

    recipes.sort(key=lambda r: int(r.get("id", 0)))
    return recipes


def _infer_type(*, name: str, description: str) -> str:
    text = f"{name} {description}".lower()
    if any(k in text for k in ["soup", "broth"]):
        return "Soup"
    if any(k in text for k in ["stew", "sauce"]):
        return "Stew"
    if any(k in text for k in ["tea", "juice", "drink", "smoothie", "shake", "latte", "coffee"]):
        return "Drink"
    if any(k in text for k in ["snack", "street food", "fritters"]):
        return "Snack"
    if any(k in text for k in ["dessert", "cake", "pudding", "parfait"]):
        return "Dessert"
    if any(k in text for k in ["rice", "pasta", "main", "grill", "roast"]):
        return "Main"
    return "Recipe"


def _normalize_category(value: str) -> str:
    text = (value or "").strip().lower()
    text = text.replace("&", " and ")
    text = text.replace("-", " ")
    text = re.sub(r"\brecipes?\b", "", text)
    text = re.sub(r"\bthe\b", "", text)
    text = re.sub(r"\s+", " ", text).strip()
    if text == "more international":
        return "more intercontinental"
    if text == "americas and caribbean":
        return "the americas and caribbean"
    return text


def _normalize_text(value: str) -> str:
    text = (value or "").lower()
    text = text.replace("&", " and ")
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def _stem_token(token: str) -> str:
    if token.endswith("ies") and len(token) > 4:
        return token[:-3] + "y"
    if token.endswith("s") and len(token) > 3:
        return token[:-1]
    return token


def get_recipe_by_id(recipe_id: int) -> dict | None:
    recipes = load_data()
    return next((r for r in recipes if int(r.get("id", -1)) == recipe_id), None)


def list_categories() -> list[str]:
    recipes = load_data()
    return sorted({str(r.get("category", "")).strip() for r in recipes if r.get("category")})


def filter_recipes(
    *,
    category: str | None = None,
    recipe_type: str | None = None,
    search: str | None = None,
    limit: int = 100,
) -> list[dict]:
    results = load_data()

    if category:
        requested = _normalize_category(category)
        if requested and requested != "all":
            results = [
                r
                for r in results
                if _normalize_category(str(r.get("category", ""))) == requested
            ]
    if recipe_type:
        results = [r for r in results if recipe_type.lower() in str(r.get("type", "")).lower()]
    if search:
        q_raw = _normalize_text(search)
        q = _stem_token(q_raw)
        direct = [
            r
            for r in results
            if q in _stem_token(
                _normalize_text(
                    " ".join(
                        [
                            str(r.get("name", "")),
                            str(r.get("description", "")),
                            str(r.get("category", "")),
                            str(r.get("type", "")),
                        ]
                    )
                )
            )
        ]
        if direct:
            results = direct
        else:
            stop_words = {"recipe", "recipes", "dish", "dishes", "food", "foods"}
            tokens = [
                _stem_token(t)
                for t in q_raw.split()
                if len(t) > 2 and t not in stop_words
            ]
            if tokens:
                token_match = []
                for r in results:
                    hay = _stem_token(
                        _normalize_text(
                            " ".join(
                                [
                                    str(r.get("name", "")),
                                    str(r.get("description", "")),
                                    str(r.get("category", "")),
                                    str(r.get("type", "")),
                                ]
                            )
                        )
                    )
                    if all(tok in hay for tok in tokens):
                        token_match.append(r)
                results = token_match

    return results[: max(1, limit)]
