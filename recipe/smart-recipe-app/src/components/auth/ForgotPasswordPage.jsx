import { useState } from "react";
import { authUrl } from "../../config/api";
import { FaEnvelope, FaExclamationTriangle, FaCheckCircle } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

export default function ForgotPasswordPage({ onNavigate }) {
  const { theme } = useTheme();
  const styles = getStyles(theme === "dark");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!email.trim()) {
      setEmailError("Email is required");
      return;
    }
    setEmailError("");
    setApiError("");
    setLoading(true);

    try {
      const res = await fetch(authUrl("/forgot-password"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Something went wrong");
      setSuccess(true);
    } catch (err) {
      setApiError(err.message);
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <style>{css}</style>
      <div style={styles.overlay} />

      <div style={styles.cardWrap}>
        <div style={styles.card}>
          <div style={styles.badge}>Account Recovery</div>
          <h1 style={styles.title}>Forgot your password?</h1>
          <p style={styles.sub}>Enter your email and we will send a secure reset link.</p>

          {success ? (
            <div style={styles.successBox}>
              <FaCheckCircle size={28} color="#166534" />
              <p style={styles.successTitle}>Reset link sent</p>
              <p style={styles.successText}>
                Check <strong>{email}</strong> for your reset instructions.
              </p>
              <button onClick={() => onNavigate("login")} style={styles.secondaryBtn}>
                Back to Login
              </button>
            </div>
          ) : (
            <>
              {apiError && (
                <div style={styles.errorBox}>
                  <FaExclamationTriangle />
                  <span>{apiError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <label style={styles.label}>Email Address</label>
                <div style={styles.inputWrap}>
                  <FaEnvelope color="#64748b" size={14} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    style={{ ...styles.input, borderColor: emailError ? "#dc2626" : "#dbe3ee" }}
                  />
                </div>
                {emailError && <p style={styles.fieldError}>{emailError}</p>}

                <button type="submit" disabled={loading} style={styles.primaryBtn}>
                  {loading ? "Sending..." : "Send Reset Link"}
                </button>
              </form>

              <p style={styles.helpText}>
                Remember your password?{" "}
                <button type="button" style={styles.linkBtn} onClick={() => onNavigate("login")}>
                  Login
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const css = `
  * { box-sizing: border-box; }
`;

function getStyles(isDark) {
  return {
    page: {
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      padding: "1rem",
      position: "relative",
      overflow: "hidden",
      backgroundImage:
        "url('https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=1600&q=80')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      fontFamily: "'Merriweather', Georgia, serif",
    },
    overlay: {
      position: "absolute",
      inset: 0,
      background: isDark
        ? "linear-gradient(120deg, rgba(2,6,23,0.82), rgba(2,6,23,0.66))"
        : "linear-gradient(120deg, rgba(15,23,42,0.72), rgba(15,23,42,0.45))",
    },
    cardWrap: { width: "100%", maxWidth: 480, zIndex: 1 },
    card: {
      background: isDark ? "rgba(15,23,42,0.92)" : "rgba(255,255,255,0.96)",
      border: `1px solid ${isDark ? "#334155" : "#dbe3ee"}`,
      borderRadius: 18,
      padding: "1.5rem",
      boxShadow: "0 20px 60px rgba(2,6,23,0.3)",
    },
    badge: {
      display: "inline-block",
      padding: "0.25rem 0.6rem",
      borderRadius: 999,
      border: `1px solid ${isDark ? "#475569" : "#cbd5e1"}`,
      color: isDark ? "#cbd5e1" : "#475569",
      fontSize: "0.7rem",
      fontWeight: 700,
      marginBottom: "0.7rem",
    },
    title: { margin: 0, color: isDark ? "#f8fafc" : "#0f172a", fontSize: "1.55rem" },
    sub: { color: isDark ? "#cbd5e1" : "#475569", margin: "0.5rem 0 1rem", fontSize: "0.92rem", lineHeight: 1.6 },
    label: { display: "block", marginBottom: "0.4rem", color: isDark ? "#e2e8f0" : "#334155", fontSize: "0.8rem", fontWeight: 700 },
    inputWrap: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      border: `1px solid ${isDark ? "#334155" : "#dbe3ee"}`,
      borderRadius: 10,
      padding: "0.65rem 0.75rem",
      background: isDark ? "#111827" : "#fff",
    },
    input: {
      width: "100%",
      border: "none",
      outline: "none",
      fontSize: "0.92rem",
      background: "transparent",
      color: isDark ? "#f8fafc" : "#0f172a",
    },
    fieldError: { marginTop: "0.35rem", color: "#dc2626", fontSize: "0.75rem" },
    primaryBtn: {
      width: "100%",
      marginTop: "0.9rem",
      border: "none",
      borderRadius: 10,
      padding: "0.75rem 0.9rem",
      background: "#ea580c",
      color: "#fff",
      fontWeight: 700,
      cursor: "pointer",
    },
    secondaryBtn: {
      marginTop: "0.8rem",
      border: `1px solid ${isDark ? "#475569" : "#cbd5e1"}`,
      borderRadius: 10,
      padding: "0.65rem 0.9rem",
      background: isDark ? "#111827" : "#fff",
      color: isDark ? "#e2e8f0" : "#334155",
      fontWeight: 700,
      cursor: "pointer",
    },
    helpText: { marginTop: "0.95rem", textAlign: "center", color: isDark ? "#cbd5e1" : "#475569", fontSize: "0.86rem" },
    linkBtn: {
      border: "none",
      background: "none",
      color: "#ea580c",
      fontWeight: 700,
      cursor: "pointer",
      padding: 0,
    },
    errorBox: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      border: "1px solid #fecaca",
      background: "#fff1f2",
      color: "#b91c1c",
      padding: "0.6rem 0.75rem",
      borderRadius: 10,
      marginBottom: "0.8rem",
      fontSize: "0.84rem",
    },
    successBox: {
      textAlign: "center",
      border: "1px solid #bbf7d0",
      background: "#f0fdf4",
      borderRadius: 12,
      padding: "1rem",
    },
    successTitle: { margin: "0.45rem 0 0.2rem", fontSize: "1rem", color: "#166534", fontWeight: 800 },
    successText: { margin: 0, color: "#166534", fontSize: "0.9rem", lineHeight: 1.5 },
  };
}
