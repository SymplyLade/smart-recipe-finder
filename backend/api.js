const BASE_URL = (import.meta?.env?.VITE_AUTH_API_BASE || "http://localhost:8000/api/auth").replace(/\/+$/, "");

async function request(endpoint, options = {}) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.detail || "Something went wrong");
  }
  return data;
}

export const authAPI = {
  signup: (body) =>
    request("/signup", { method: "POST", body: JSON.stringify(body) }),

  login: (body) =>
    request("/login", { method: "POST", body: JSON.stringify(body) }),

  forgotPassword: (email) =>
    request("/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),

  resetPassword: (token, new_password) =>
    request("/reset-password", {
      method: "POST",
      body: JSON.stringify({ token, new_password }),
    }),

  getMe: (token) =>
    request("/me", {
      headers: { Authorization: `Bearer ${token}` },
    }),
};
