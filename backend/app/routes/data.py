from fastapi import APIRouter, HTTPException, Query

from script import filter_recipes, get_recipe_by_id, list_categories, load_data

router = APIRouter()


@router.get("/health")
def data_health():
    try:
        total = len(load_data())
    except RuntimeError as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc
    return {"status": "ok", "total": total}


@router.get("/recipes")
def get_recipes(
    category: str | None = Query(default=None),
    type: str | None = Query(default=None),
    search: str | None = Query(default=None),
    limit: int = Query(default=100, ge=1, le=500),
):
    try:
        results = filter_recipes(
            category=category,
            recipe_type=type,
            search=search,
            limit=limit,
        )
    except RuntimeError as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc

    return {"total": len(results), "recipes": results}


@router.get("/recipes/{recipe_id}")
def get_recipe(recipe_id: int):
    try:
        recipe = get_recipe_by_id(recipe_id)
    except RuntimeError as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc

    if not recipe:
        raise HTTPException(status_code=404, detail="Recipe not found")
    return recipe


@router.get("/categories")
def get_data_categories():
    try:
        categories = list_categories()
    except RuntimeError as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc

    return {"categories": categories}
