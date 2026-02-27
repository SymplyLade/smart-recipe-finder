import { useState } from "react";
import { FaHeart, FaRegHeart, FaClock, FaUserFriends, FaChartBar } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";

export default function RecipeCard({ recipe, isFavorite, onToggleFavorite, fullScreen = false }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [expanded, setExpanded] = useState(false);
  const ingredientList = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];

  const normalizedIngredients = ingredientList
    .map((ing) => {
      if (typeof ing === "string") return { name: ing, measurement: "" };
      if (ing && typeof ing === "object") {
        return {
          name: String(ing.name || "").trim(),
          measurement: String(ing.measurement || "").trim(),
        };
      }
      return { name: "", measurement: "" };
    })
    .filter((ing) => ing.name);

  const uniqueIngredients = normalizedIngredients.filter(
    (ing, idx, arr) => idx === arr.findIndex((x) => x.name.toLowerCase() === ing.name.toLowerCase())
  );

  const steps =
    Array.isArray(recipe.steps) && recipe.steps.length
      ? recipe.steps
      : typeof recipe.instructions === "string"
        ? recipe.instructions
            .split(/\.\s+/)
            .map((s) => s.trim())
            .filter(Boolean)
        : [];

  return (
    <div
      style={{
        background: isDark ? "#111827" : "#fff",
        borderRadius: fullScreen ? 0 : 16,
        overflow: "hidden",
        boxShadow: fullScreen ? "none" : (isDark ? "0 4px 24px rgba(2,6,23,0.45)" : "0 4px 24px rgba(0,0,0,0.08)"),
        border: `1px solid ${isDark ? "#334155" : "#f0e6d3"}`,
        fontFamily: "'Georgia', serif",
        transition: "transform 0.2s, box-shadow 0.2s",
        width: "100%",
        minHeight: fullScreen ? "70vh" : "auto",
      }}
      onMouseEnter={(e) => {
        if (fullScreen) return;
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = isDark ? "0 12px 36px rgba(2,6,23,0.6)" : "0 12px 36px rgba(0,0,0,0.13)";
      }}
      onMouseLeave={(e) => {
        if (fullScreen) return;
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = isDark ? "0 4px 24px rgba(2,6,23,0.45)" : "0 4px 24px rgba(0,0,0,0.08)";
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg, #2d1810, #4a2318)",
          padding: "1.25rem 1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "0.75rem",
        }}
      >
        <div>
          <span
            style={{
              background: "rgba(200,80,42,0.3)",
              color: "#e8824a",
              fontSize: "0.68rem",
              fontWeight: 700,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              padding: "0.2rem 0.65rem",
              borderRadius: 20,
              display: "inline-block",
              marginBottom: "0.45rem",
            }}
          >
            {recipe.category}
          </span>
          <h2
            style={{
              fontSize: "1.25rem",
              fontWeight: 800,
              color: "#fff",
              margin: 0,
              lineHeight: 1.25,
            }}
          >
            {recipe.name}
          </h2>
        </div>

        {onToggleFavorite && (
          <button
            onClick={() => onToggleFavorite(recipe.name)}
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "1.35rem",
              flexShrink: 0,
              filter: isFavorite ? "none" : "grayscale(1) opacity(0.45)",
              transform: isFavorite ? "scale(1.15)" : "scale(1)",
              transition: "all 0.2s",
              padding: "0.1rem",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.25)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = isFavorite ? "scale(1.15)" : "scale(1)")}
          >
            {isFavorite ? <FaHeart color="#e85b4a" /> : <FaRegHeart color="#e85b4a" />}
          </button>
        )}
      </div>

      {(recipe.prepTime || recipe.servings || recipe.difficulty) && (
        <div
          style={{
          display: "flex",
          gap: "1.25rem",
          padding: "0.7rem 1.5rem",
          background: isDark ? "#0f172a" : "#fdf6ee",
          borderBottom: `1px solid ${isDark ? "#334155" : "#f0e6d3"}`,
          flexWrap: "wrap",
        }}
      >
        {recipe.prepTime && (
            <span style={{ fontSize: "0.8rem", color: isDark ? "#cbd5e1" : "#7a4a2a" }}>
              <FaClock style={{ marginRight: "0.35rem", verticalAlign: "-2px" }} /> {recipe.prepTime}
            </span>
          )}
          {recipe.servings && (
            <span style={{ fontSize: "0.8rem", color: isDark ? "#cbd5e1" : "#7a4a2a" }}>
              <FaUserFriends style={{ marginRight: "0.35rem", verticalAlign: "-2px" }} /> {recipe.servings}
            </span>
          )}
          {recipe.difficulty && (
            <span style={{ fontSize: "0.8rem", color: isDark ? "#cbd5e1" : "#7a4a2a" }}>
              <FaChartBar style={{ marginRight: "0.35rem", verticalAlign: "-2px" }} /> {recipe.difficulty}
            </span>
          )}
        </div>
      )}

      <div style={{ padding: "1.4rem 1.5rem" }}>
        <p
          style={{
            fontSize: "0.72rem",
            fontWeight: 700,
            color: "#c8502a",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            marginBottom: "0.55rem",
          }}
        >
          Ingredients
        </p>
        <ul style={{ margin: "0 0 1.35rem 0", padding: 0, listStyle: "none" }}>
          {uniqueIngredients.slice(0, expanded ? undefined : 4).map((ing, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.32rem 0",
                fontSize: "0.9rem",
                color: isDark ? "#e2e8f0" : "#3a2010",
                borderBottom:
                  i < Math.min(uniqueIngredients.length, expanded ? uniqueIngredients.length : 4) - 1
                    ? `1px dashed ${isDark ? "#334155" : "#f0e6d3"}`
                    : "none",
              }}
            >
              <span style={{ color: isDark ? "#e2e8f0" : "#4a3020" }}>
                {`${ing.name}${ing.measurement ? ` (${ing.measurement})` : ""}`}
              </span>
            </li>
          ))}
          {!expanded && uniqueIngredients.length > 4 && (
            <li style={{ fontSize: "0.8rem", color: isDark ? "#fb923c" : "#c8502a", paddingTop: "0.35rem", fontStyle: "italic" }}>
              +{uniqueIngredients.length - 4} more ingredients...
            </li>
          )}
        </ul>

        <p
          style={{
            fontSize: "0.72rem",
            fontWeight: 700,
            color: "#c8502a",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            marginBottom: "0.55rem",
          }}
        >
          Instructions
        </p>
        {steps.length > 0 ? (
          <div style={{ display: "grid", gap: "0.35rem" }}>
            {steps.slice(0, expanded ? steps.length : 3).map((step, idx) => (
              <p key={idx} style={{ margin: 0, fontSize: "0.9rem", color: isDark ? "#e2e8f0" : "#4a3020", lineHeight: 1.7 }}>
                <strong>{`Step ${idx + 1}:`}</strong> {step}
              </p>
            ))}
          </div>
        ) : (
          <p style={{ margin: 0, fontSize: "0.9rem", color: isDark ? "#e2e8f0" : "#4a3020", lineHeight: 1.7 }}>{recipe.instructions}</p>
        )}

        {recipe.source_url && (
          <p style={{ margin: "0.8rem 0 0 0", fontSize: "0.84rem", color: isDark ? "#cbd5e1" : "#7a5a3a" }}>
            <strong>Source:</strong>{" "}
            <a
              href={recipe.source_url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: isDark ? "#fb923c" : "#c8502a", textDecoration: "underline" }}
            >
              {recipe.source_name || recipe.source_url}
            </a>
          </p>
        )}

        {(recipe.dish_overview || recipe.cultural_context) && (
          <div style={{ marginTop: "1rem", padding: "0.75rem", background: isDark ? "#0f172a" : "#fdf6ee", border: `1px solid ${isDark ? "#334155" : "#f0e6d3"}`, borderRadius: 10 }}>
            <p style={{ margin: "0 0 0.35rem 0", fontSize: "0.72rem", fontWeight: 700, color: "#c8502a", letterSpacing: "1.5px", textTransform: "uppercase" }}>
              About This Dish
            </p>
            {recipe.dish_overview && (
              <p style={{ margin: 0, fontSize: "0.84rem", color: isDark ? "#e2e8f0" : "#4a3020", lineHeight: 1.65 }}>
                {recipe.dish_overview}
              </p>
            )}
            {recipe.cultural_context && (
              <p style={{ margin: "0.35rem 0 0 0", fontSize: "0.82rem", color: isDark ? "#cbd5e1" : "#7a5a3a", lineHeight: 1.6 }}>
                <strong>Context:</strong> {recipe.cultural_context}
              </p>
            )}
          </div>
        )}

        {(recipe.suitable_for || recipe.avoid_for || recipe.health_note) && (
          <div style={{ marginTop: "1rem", padding: "0.75rem", background: isDark ? "#0f172a" : "#fff9f2", border: `1px solid ${isDark ? "#334155" : "#f0e6d3"}`, borderRadius: 10 }}>
            <p style={{ margin: "0 0 0.35rem 0", fontSize: "0.72rem", fontWeight: 700, color: "#c8502a", letterSpacing: "1.5px", textTransform: "uppercase" }}>
              Who Can Eat This Meal
            </p>
            {Array.isArray(recipe.suitable_for) && recipe.suitable_for.length > 0 && (
              <p style={{ margin: 0, fontSize: "0.84rem", color: "#2f5d3a", lineHeight: 1.65 }}>
                <strong>Suitable for:</strong> {recipe.suitable_for.join(", ")}
              </p>
            )}
            {Array.isArray(recipe.avoid_for) && recipe.avoid_for.length > 0 && (
              <p style={{ margin: "0.35rem 0 0 0", fontSize: "0.84rem", color: "#8a3b2a", lineHeight: 1.65 }}>
                <strong>Use caution/avoid:</strong> {recipe.avoid_for.join(", ")}
              </p>
            )}
            {recipe.health_note && (
              <p style={{ margin: "0.4rem 0 0 0", fontSize: "0.8rem", color: isDark ? "#cbd5e1" : "#7a5a3a", lineHeight: 1.6 }}>
                <strong>Health note:</strong> {recipe.health_note}
              </p>
            )}
            <p style={{ margin: "0.45rem 0 0 0", fontSize: "0.76rem", color: isDark ? "#94a3b8" : "#9a7a5a", lineHeight: 1.5 }}>
              This is general food guidance, not medical advice.
            </p>
          </div>
        )}

        <button
          onClick={() => setExpanded((e) => !e)}
          style={{
            marginTop: "1rem",
            background: "none",
            border: `1px solid ${isDark ? "#fb923c" : "#e8824a"}`,
            color: isDark ? "#fb923c" : "#c8502a",
            padding: "0.24rem 0.62rem",
            borderRadius: 20,
            fontSize: "0.68rem",
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "inherit",
            transition: "all 0.18s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = isDark ? "#fb923c" : "#c8502a";
            e.currentTarget.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "none";
            e.currentTarget.style.color = isDark ? "#fb923c" : "#c8502a";
          }}
        >
          {expanded ? "Show Less ↑" : "Show More ↓"}
        </button>
      </div>
    </div>
  );
}
