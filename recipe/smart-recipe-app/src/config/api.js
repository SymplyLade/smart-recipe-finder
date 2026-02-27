const DEFAULT_AUTH_API_BASE = "http://localhost:8000/api/auth";
const DEFAULT_RECIPE_API_BASE = "http://localhost:8000/api/data";

export const AUTH_API_BASE =
  (import.meta.env.VITE_AUTH_API_BASE || DEFAULT_AUTH_API_BASE).replace(/\/+$/, "");
export const RECIPE_API_BASE =
  (import.meta.env.VITE_RECIPE_API_BASE || DEFAULT_RECIPE_API_BASE).replace(/\/+$/, "");

export function authUrl(path) {
  return `${AUTH_API_BASE}${path}`;
}

export function recipeUrl(path) {
  return `${RECIPE_API_BASE}${path}`;
}
