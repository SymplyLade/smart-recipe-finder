// import { createContext, useContext, useState, useEffect } from "react";

// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const [user, setUser]       = useState(null);
//   const [token, setToken]     = useState(null);
//   const [loading, setLoading] = useState(true);

//   // ── Restore session on page load ──────────────────────────────────────────
//   useEffect(() => {
//     try {
//       const savedToken = localStorage.getItem("recipe_token");
//       const savedUser  = localStorage.getItem("recipe_user");
//       if (savedToken && savedUser) {
//         setToken(savedToken);
//         setUser(JSON.parse(savedUser));
//       }
//     } catch {
//       // Corrupted storage — clear it
//       localStorage.removeItem("recipe_token");
//       localStorage.removeItem("recipe_user");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   // ── Login — save token + user to state & localStorage ────────────────────
//   const login = (accessToken, userData) => {
//     setToken(accessToken);
//     setUser(userData);
//     localStorage.setItem("recipe_token", accessToken);
//     localStorage.setItem("recipe_user", JSON.stringify(userData));
//   };

//   // ── Logout — clear everything ─────────────────────────────────────────────
//   const logout = () => {
//     setToken(null);
//     setUser(null);
//     localStorage.removeItem("recipe_token");
//     localStorage.removeItem("recipe_user");
//   };

//   // ── Authenticated fetch helper ────────────────────────────────────────────
//   const authFetch = async (url, options = {}) => {
//     const res = await fetch(url, {
//       ...options,
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//         ...options.headers,
//       },
//     });

//     // Token expired or invalid — auto logout
//     if (res.status === 401) {
//       logout();
//       throw new Error("Session expired. Please sign in again.");
//     }

//     const data = await res.json();
//     if (!res.ok) throw new Error(data.detail || "Request failed");
//     return data;
//   };

//   return (
//     <AuthContext.Provider value={{ user, token, loading, login, logout, authFetch }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
//   return ctx;
// }




import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedToken = localStorage.getItem("recipe_token");
      const savedUser = localStorage.getItem("recipe_user");
      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      }
    } catch {
      localStorage.removeItem("recipe_token");
      localStorage.removeItem("recipe_user");
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (accessToken, userData) => {
    setToken(accessToken);
    setUser(userData);
    localStorage.setItem("recipe_token", accessToken);
    localStorage.setItem("recipe_user", JSON.stringify(userData));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("recipe_token");
    localStorage.removeItem("recipe_user");
  };

  const authFetch = async (url, options = {}) => {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    });
    if (res.status === 401) {
      logout();
      throw new Error("Session expired. Please sign in again.");
    }
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || "Request failed");
    return data;
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, authFetch }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}