import { useState } from "react";

const S = {
  label: {
    display: "block",
    fontSize: "0.75rem",
    fontWeight: "700",
    color: "#7a5a3a",
    letterSpacing: "1.2px",
    textTransform: "uppercase",
    marginBottom: "0.4rem",
  },
  input: {
    width: "100%",
    padding: "0.85rem 1rem",
    borderRadius: "10px",
    border: "2px solid #f0e6d3",
    fontSize: "0.95rem",
    fontFamily: "'Georgia', serif",
    color: "#2d1810",
    background: "#fdf6ee",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    boxSizing: "border-box",
  },
  inputFocus: {
    borderColor: "#e8824a",
    boxShadow: "0 0 0 3px rgba(232,130,74,0.15)",
  },
  error: {
    fontSize: "0.78rem",
    color: "#c8502a",
    marginTop: "0.3rem",
  },
};

export function InputField({ label, error, type = "text", ...props }) {
  const [focused, setFocused] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const isPassword = type === "password";

  return (
    <div style={{ marginBottom: "1.1rem" }}>
      {label && <label style={S.label}>{label}</label>}
      <div style={{ position: "relative" }}>
        <input
          type={isPassword && showPass ? "text" : type}
          style={{
            ...S.input,
            ...(focused ? S.inputFocus : {}),
            ...(error ? { borderColor: "#e8502a" } : {}),
            paddingRight: isPassword ? "2.8rem" : "1rem",
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPass((s) => !s)}
            style={{
              position: "absolute",
              right: "0.8rem",
              top: "50%",
              transform: "translateY(-50%)",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "1rem",
              color: "#9a7a5a",
              padding: 0,
            }}
          >
            {showPass ? "🙈" : "👁️"}
          </button>
        )}
      </div>
      {error && <p style={S.error}>{error}</p>}
    </div>
  );
}

export function SubmitButton({ children, loading, disabled }) {
  return (
    <button
      type="submit"
      disabled={loading || disabled}
      style={{
        width: "100%",
        padding: "0.9rem",
        background:
          loading || disabled
            ? "#d4a882"
            : "linear-gradient(135deg, #c8502a, #e8824a)",
        color: "white",
        border: "none",
        borderRadius: "10px",
        fontSize: "1rem",
        fontWeight: "700",
        fontFamily: "'Georgia', serif",
        cursor: loading || disabled ? "not-allowed" : "pointer",
        transition: "all 0.2s",
        boxShadow: loading || disabled ? "none" : "0 4px 16px rgba(200,80,42,0.3)",
        letterSpacing: "0.3px",
      }}
      onMouseEnter={(e) => {
        if (!loading && !disabled)
          e.target.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => (e.target.style.transform = "translateY(0)")}
    >
      {loading ? (
        <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
          <span
            style={{
              width: 16,
              height: 16,
              border: "2px solid rgba(255,255,255,0.4)",
              borderTop: "2px solid white",
              borderRadius: "50%",
              display: "inline-block",
              animation: "spin 0.7s linear infinite",
            }}
          />
          {loading}
        </span>
      ) : (
        children
      )}
    </button>
  );
}

export function Alert({ type, message }) {
  if (!message) return null;
  const isError = type === "error";
  return (
    <div
      style={{
        padding: "0.8rem 1rem",
        borderRadius: "10px",
        fontSize: "0.88rem",
        marginBottom: "1rem",
        background: isError ? "#fff0ee" : "#edf7f0",
        border: `1px solid ${isError ? "#f0c0b0" : "#a8d5b8"}`,
        color: isError ? "#c8502a" : "#2a7a4a",
        display: "flex",
        alignItems: "flex-start",
        gap: "0.5rem",
      }}
    >
      <span>{isError ? "⚠️" : "✅"}</span>
      <span>{message}</span>
    </div>
  );
}

export function AuthCard({ title, subtitle, emoji, children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1a0f0a 0%, #2d1810 50%, #1a0f0a 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        fontFamily: "'Georgia', serif",
      }}
    >
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        * { box-sizing: border-box; }
        ::placeholder { color: #c9a882 !important; }
        a { color: #e8824a; text-decoration: none; }
        a:hover { text-decoration: underline; }
      `}</style>

      <div
        style={{
          width: "100%",
          maxWidth: 420,
          animation: "fadeUp 0.5s ease forwards",
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "0.25rem" }}>{emoji || "🍳"}</div>
          <h1
            style={{
              color: "#fff",
              fontSize: "1.6rem",
              fontWeight: "900",
              margin: 0,
              letterSpacing: "-0.5px",
            }}
          >
            Smart Recipe <span style={{ color: "#e8824a" }}>Finder</span>
          </h1>
        </div>

        {/* Card */}
        <div
          style={{
            background: "#fff",
            borderRadius: "20px",
            padding: "2rem",
            boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
          }}
        >
          <h2
            style={{
              fontSize: "1.3rem",
              fontWeight: "800",
              color: "#2d1810",
              margin: "0 0 0.3rem 0",
            }}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              style={{
                fontSize: "0.88rem",
                color: "#9a7a5a",
                margin: "0 0 1.5rem 0",
                lineHeight: 1.5,
                fontStyle: "italic",
              }}
            >
              {subtitle}
            </p>
          )}
          <div style={{ borderTop: "1px solid #f0e6d3", marginBottom: "1.5rem" }} />
          {children}
        </div>
      </div>
    </div>
  );
}
