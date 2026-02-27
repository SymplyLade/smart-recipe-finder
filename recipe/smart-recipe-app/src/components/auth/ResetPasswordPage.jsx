import { useEffect, useState } from "react";
import { authUrl } from "../../config/api";
import { FaLock, FaCheckCircle, FaEye, FaEyeSlash, FaExclamationTriangle } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

export default function ResetPasswordPage({ onNavigate }) {
  const { theme } = useTheme();
  const styles = getStyles(theme === "dark");
  const [form, setForm] = useState({ password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("token");
    if (t) setToken(t);
    else setApiError("No reset token found. Please request a new reset link.");
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (form.password.length < 8) e.password = "At least 8 characters";
    else if (!/[A-Z]/.test(form.password)) e.password = "Must include an uppercase letter";
    else if (!/[0-9]/.test(form.password)) e.password = "Must include a number";
    if (form.password !== form.confirm) e.confirm = "Passwords do not match";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    if (!token) return;
    setErrors({});
    setApiError("");
    setLoading(true);

    try {
      const res = await fetch(authUrl("/reset-password"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, new_password: form.password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Reset failed");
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
          <div style={styles.badge}>Secure Reset</div>
          <h1 style={styles.title}>Create a new password</h1>
          <p style={styles.sub}>Use a strong password and keep your account safe.</p>

          {success ? (
            <div style={styles.successBox}>
              <FaCheckCircle size={28} color="#166534" />
              <p style={styles.successTitle}>Password updated</p>
              <p style={styles.successText}>You can now continue and login with your new password.</p>
              <button onClick={() => onNavigate("login")} style={styles.secondaryBtn}>
                Continue to Login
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
                <Field label="New Password" error={errors.password}>
                  <PasswordInput
                    value={form.password}
                    onChange={set("password")}
                    placeholder="Min 8 chars, 1 uppercase, 1 number"
                    hasError={!!errors.password}
                  />
                </Field>

                <Field label="Confirm Password" error={errors.confirm}>
                  <PasswordInput
                    value={form.confirm}
                    onChange={set("confirm")}
                    placeholder="Repeat your new password"
                    hasError={!!errors.confirm}
                  />
                </Field>

                <button type="submit" disabled={loading || !token} style={styles.primaryBtn}>
                  {loading ? "Resetting..." : "Reset Password"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div style={{ marginBottom: "0.85rem" }}>
      <label style={styles.label}>{label}</label>
      {children}
      {error && <p style={styles.fieldError}>{error}</p>}
    </div>
  );
}

function PasswordInput({ value, onChange, placeholder, hasError }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ ...styles.inputWrap, borderColor: hasError ? "#dc2626" : "#dbe3ee" }}>
      <FaLock color="#64748b" size={13} />
      <input
        type={show ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete="new-password"
        style={styles.input}
      />
      <button type="button" onClick={() => setShow((s) => !s)} style={styles.eyeBtn}>
        {show ? <FaEyeSlash /> : <FaEye />}
      </button>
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
        "url('https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1600&q=80')",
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
    cardWrap: { width: "100%", maxWidth: 500, zIndex: 1 },
    card: {
      background: isDark ? "rgba(15,23,42,0.93)" : "rgba(255,255,255,0.97)",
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
      border: "1px solid #dbe3ee",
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
    eyeBtn: {
      border: "none",
      background: "none",
      color: "#64748b",
      cursor: "pointer",
      padding: 0,
      display: "grid",
      placeItems: "center",
    },
    fieldError: { marginTop: "0.35rem", color: "#dc2626", fontSize: "0.75rem" },
    primaryBtn: {
      width: "100%",
      marginTop: "0.8rem",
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
