import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { authUrl } from "../../config/api";
import { FaEye, FaEyeSlash, FaExclamationTriangle, FaCheckCircle } from "react-icons/fa";
import logo from "../../assets/recipe-logo.svg";

export default function SignupPage({ onNavigate }) {
  const { login } = useAuth();
  const { theme } = useTheme();
  const styles = getStyles(theme === "dark");
  const [form, setForm] = useState({ full_name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = "Full name is required";
    if (!form.email) e.email = "Email is required";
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
    setErrors({});
    setApiError("");
    setLoading(true);

    try {
      const res = await fetch(authUrl("/signup"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: form.full_name,
          email: form.email,
          password: form.password,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Signup failed");
      login(data.access_token, data.user);
      onNavigate("app");
    } catch (err) {
      setApiError(err.message);
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <style>{css}</style>

      <div style={styles.wrapper}>
        <div style={styles.logoWrap}>
          <img src={logo} alt="LNC (LADENUTRICARE) logo" style={{ height: 34, width: "auto" }} />
        </div>

        <div style={styles.card}>
          <h1 style={styles.title}>Create account</h1>
          <p style={styles.sub}>Start saving favorites and getting tailored recipe results.</p>

          {apiError && <Alert type="error" message={apiError} />}

          <form onSubmit={handleSubmit} noValidate>
            <Field label="Full Name" error={errors.full_name} styles={styles}>
              <input
                style={styles.input}
                placeholder="Jane Doe"
                value={form.full_name}
                onChange={set("full_name")}
                autoComplete="name"
              />
            </Field>

            <Field label="Email Address" error={errors.email} styles={styles}>
              <input
                style={styles.input}
                type="email"
                placeholder="jane@example.com"
                value={form.email}
                onChange={set("email")}
                autoComplete="email"
              />
            </Field>

            <Field label="Password" error={errors.password} styles={styles}>
              <PasswordInput
                styles={styles}
                value={form.password}
                onChange={set("password")}
                placeholder="Min 8 chars, 1 uppercase, 1 number"
                autoComplete="new-password"
              />
            </Field>

            <Field label="Confirm Password" error={errors.confirm} styles={styles}>
              <PasswordInput
                styles={styles}
                value={form.confirm}
                onChange={set("confirm")}
                placeholder="Repeat your password"
                autoComplete="new-password"
              />
            </Field>

            <SubmitBtn loading={loading} styles={styles}>Create Account</SubmitBtn>
          </form>

          <p style={styles.switchText}>
            Already have an account?{" "}
            <span style={styles.link} onClick={() => onNavigate("login")}>
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, children, styles }) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <label style={styles.label}>{label}</label>
      {children}
      {error && <p style={styles.fieldError}>{error}</p>}
    </div>
  );
}

function PasswordInput({ value, onChange, placeholder, autoComplete, styles }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <input
        type={show ? "text" : "password"}
        style={{ ...styles.input, paddingRight: "2.8rem" }}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
      />
      <button type="button" onClick={() => setShow((s) => !s)} style={styles.eyeBtn}>
        {show ? <FaEyeSlash /> : <FaEye />}
      </button>
    </div>
  );
}

function SubmitBtn({ loading, children, disabled, styles }) {
  return (
    <button type="submit" disabled={loading || disabled} style={{ ...styles.submitBtn, opacity: loading || disabled ? 0.75 : 1 }}>
      {loading ? "Creating account..." : children}
    </button>
  );
}

function Alert({ type, message }) {
  return (
    <div
      style={{
        padding: "0.7rem 0.85rem",
        borderRadius: 10,
        fontSize: "0.86rem",
        marginBottom: "1rem",
        background: type === "error" ? "#fef2f2" : "#ecfdf5",
        border: `1px solid ${type === "error" ? "#fecaca" : "#a7f3d0"}`,
        color: type === "error" ? "#b91c1c" : "#047857",
        display: "flex",
        gap: "0.45rem",
      }}
    >
      <span>{type === "error" ? <FaExclamationTriangle /> : <FaCheckCircle />}</span>
      <span>{message}</span>
    </div>
  );
}

const css = `
  @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  * { box-sizing: border-box; }
`;

function getStyles(isDark) {
  return {
  page: {
    minHeight: "100vh",
    background: isDark ? "#0b1220" : "#f3f6fb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "1rem",
  },
  wrapper: {
    width: "100%",
    maxWidth: 430,
    animation: "fadeUp 0.35s ease forwards",
  },
  logoWrap: {
    textAlign: "center",
    marginBottom: "0.85rem",
  },
  card: {
    background: isDark ? "#111827" : "#fff",
    border: `1px solid ${isDark ? "#334155" : "#dbe3ee"}`,
    borderRadius: 16,
    padding: "1.4rem",
    boxShadow: "0 14px 32px rgba(15,23,42,0.07)",
  },
  title: {
    margin: 0,
    fontSize: "1.35rem",
    color: isDark ? "#f8fafc" : "#0f172a",
  },
  sub: {
    margin: "0.45rem 0 1rem 0",
    fontSize: "0.9rem",
    color: isDark ? "#cbd5e1" : "#64748b",
    lineHeight: 1.6,
  },
  label: {
    display: "block",
    fontSize: "0.74rem",
    fontWeight: 700,
    color: isDark ? "#e2e8f0" : "#334155",
    textTransform: "uppercase",
    letterSpacing: "0.6px",
    marginBottom: "0.35rem",
  },
  input: {
    width: "100%",
    padding: "0.75rem 0.85rem",
    borderRadius: 10,
    border: `1px solid ${isDark ? "#475569" : "#cbd5e1"}`,
    fontSize: "0.9rem",
    fontFamily: "'Merriweather', Georgia, serif",
    color: isDark ? "#f8fafc" : "#0f172a",
    background: isDark ? "#0f172a" : "#fff",
  },
  fieldError: {
    fontSize: "0.75rem",
    color: "#b91c1c",
    marginTop: "0.25rem",
  },
  eyeBtn: {
    position: "absolute",
    right: "0.7rem",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    color: isDark ? "#94a3b8" : "#64748b",
  },
  submitBtn: {
    width: "100%",
    border: "1px solid #1d4ed8",
    background: "#1d4ed8",
    color: "#fff",
    padding: "0.78rem",
    borderRadius: 10,
    fontSize: "0.9rem",
    fontWeight: 700,
    fontFamily: "'Merriweather', Georgia, serif",
    cursor: "pointer",
  },
  switchText: {
    textAlign: "center",
    marginTop: "1rem",
    fontSize: "0.85rem",
    color: isDark ? "#cbd5e1" : "#64748b",
  },
  link: {
    color: "#1d4ed8",
    fontWeight: 700,
    cursor: "pointer",
    textDecoration: "underline",
    textUnderlineOffset: 3,
  },
};
}
