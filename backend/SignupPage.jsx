import { useState } from "react";
import { authAPI } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { AuthCard, InputField, SubmitButton, Alert } from "./AuthUI";

export default function SignupPage({ onNavigate }) {
  const { login } = useAuth();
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
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setApiError("");
    setLoading("Creating account…");
    try {
      const data = await authAPI.signup({
        full_name: form.full_name,
        email: form.email,
        password: form.password,
      });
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
      title="Create your account"
      subtitle="Join thousands of home cooks discovering AI-powered recipes"
    >
      <Alert type="error" message={apiError} />
      <form onSubmit={handleSubmit} noValidate>
        <InputField
          label="Full Name"
          placeholder="Jane Doe"
          value={form.full_name}
          onChange={set("full_name")}
          error={errors.full_name}
          autoComplete="name"
        />
        <InputField
          label="Email Address"
          type="email"
          placeholder="jane@example.com"
          value={form.email}
          onChange={set("email")}
          error={errors.email}
          autoComplete="email"
        />
        <InputField
          label="Password"
          type="password"
          placeholder="Min 8 chars, 1 uppercase, 1 number"
          value={form.password}
          onChange={set("password")}
          error={errors.password}
          autoComplete="new-password"
        />
        <InputField
          label="Confirm Password"
          type="password"
          placeholder="Repeat your password"
          value={form.confirm}
          onChange={set("confirm")}
          error={errors.confirm}
          autoComplete="new-password"
        />

        <SubmitButton loading={loading}>Sign Up →</SubmitButton>
      </form>

      <p style={{ textAlign: "center", marginTop: "1.25rem", fontSize: "0.88rem", color: "#7a5a3a" }}>
        Already have an account?{" "}
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate("login"); }}>
          Sign in
        </a>
      </p>
    </AuthCard>
  );
}
