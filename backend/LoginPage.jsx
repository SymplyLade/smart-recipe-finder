import { useState } from "react";
import { authAPI } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { AuthCard, InputField, SubmitButton, Alert } from "./AuthUI";

export default function LoginPage({ onNavigate }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.email) e.email = "Email is required";
    if (!form.password) e.password = "Password is required";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setApiError("");
    setLoading("Signing in…");
    try {
      const data = await authAPI.login({ email: form.email, password: form.password });
      login(data.access_token, data.user);
      onNavigate("app");
    } catch (err) {
      setApiError(err.message);
    }
    setLoading(false);
  };

  return (
    <AuthCard
      emoji="🍳"
      title="Welcome back!"
      subtitle="Sign in to discover your next favourite recipe"
    >
      <Alert type="error" message={apiError} />
      <form onSubmit={handleSubmit} noValidate>
        <InputField
          label="Email Address"
          type="email"
          placeholder="jane@example.com"
          value={form.email}
          onChange={set("email")}
          error={errors.email}
          autoComplete="email"
          autoFocus
        />
        <InputField
          label="Password"
          type="password"
          placeholder="Your password"
          value={form.password}
          onChange={set("password")}
          error={errors.password}
          autoComplete="current-password"
        />

        <div style={{ textAlign: "right", marginBottom: "1.25rem", marginTop: "-0.5rem" }}>
          <a
            href="#"
            style={{ fontSize: "0.82rem", color: "#c8502a" }}
            onClick={(e) => { e.preventDefault(); onNavigate("forgot-password"); }}
          >
            Forgot password?
          </a>
        </div>

        <SubmitButton loading={loading}>Sign In →</SubmitButton>
      </form>

      <p style={{ textAlign: "center", marginTop: "1.25rem", fontSize: "0.88rem", color: "#7a5a3a" }}>
        Don't have an account?{" "}
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate("signup"); }}>
          Sign up free
        </a>
      </p>
    </AuthCard>
  );
}
