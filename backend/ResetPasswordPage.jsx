import { useState, useEffect } from "react";
import { authAPI } from "../../services/api";
import { AuthCard, InputField, SubmitButton, Alert } from "./AuthUI";

export default function ResetPasswordPage({ onNavigate }) {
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
    else setApiError("No reset token found. Please request a new password reset link.");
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
    if (Object.keys(e).length) { setErrors(e); return; }
    if (!token) return;
    setErrors({});
    setApiError("");
    setLoading("Resetting password…");
    try {
      await authAPI.resetPassword(token, form.password);
      setSuccess(true);
    } catch (err) {
      setApiError(err.message);
    }
    setLoading(false);
  };

  return (
    <AuthCard
      emoji="🔐"
      title="Set a new password"
      subtitle="Choose a strong password for your account"
    >
      {success ? (
        <div style={{ textAlign: "center", padding: "1rem 0" }}>
          <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>🎉</div>
          <p style={{ color: "#2a7a4a", fontWeight: "600", fontSize: "0.95rem", marginBottom: "0.5rem" }}>
            Password reset successfully!
          </p>
          <p style={{ color: "#7a5a3a", fontSize: "0.88rem", lineHeight: 1.6 }}>
            Your password has been updated. You can now sign in with your new password.
          </p>
          <button
            onClick={() => onNavigate("login")}
            style={{
              marginTop: "1.5rem",
              background: "linear-gradient(135deg, #c8502a, #e8824a)",
              border: "none",
              color: "#fff",
              padding: "0.75rem 2rem",
              borderRadius: "50px",
              cursor: "pointer",
              fontFamily: "'Georgia', serif",
              fontWeight: "700",
              fontSize: "0.95rem",
            }}
          >
            Sign In Now →
          </button>
        </div>
      ) : (
        <>
          <Alert type="error" message={apiError} />
          <form onSubmit={handleSubmit} noValidate>
            <InputField
              label="New Password"
              type="password"
              placeholder="Min 8 chars, 1 uppercase, 1 number"
              value={form.password}
              onChange={set("password")}
              error={errors.password}
              autoFocus
              autoComplete="new-password"
            />
            <InputField
              label="Confirm New Password"
              type="password"
              placeholder="Repeat your new password"
              value={form.confirm}
              onChange={set("confirm")}
              error={errors.confirm}
              autoComplete="new-password"
            />
            <SubmitButton loading={loading} disabled={!token}>
              Reset Password →
            </SubmitButton>
          </form>
        </>
      )}
    </AuthCard>
  );
}
