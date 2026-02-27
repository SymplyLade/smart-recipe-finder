import { useState } from "react";
import { authAPI } from "../../services/api";
import { AuthCard, InputField, SubmitButton, Alert } from "./AuthUI";

export default function ForgotPasswordPage({ onNavigate }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!email) { setError("Please enter your email address"); return; }
    setError("");
    setLoading("Sending link…");
    try {
      const data = await authAPI.forgotPassword(email);
      setSuccess(data.message);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <AuthCard
      emoji="🔑"
      title="Reset your password"
      subtitle="Enter your email and we'll send you a reset link right away"
    >
      {success ? (
        <div style={{ textAlign: "center", padding: "1rem 0" }}>
          <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>📬</div>
          <p style={{ color: "#2a7a4a", fontWeight: "600", fontSize: "0.95rem", marginBottom: "0.5rem" }}>
            Check your inbox!
          </p>
          <p style={{ color: "#7a5a3a", fontSize: "0.88rem", lineHeight: 1.6 }}>
            {success} The link expires in 30 minutes.
          </p>
          <button
            onClick={() => onNavigate("login")}
            style={{
              marginTop: "1.5rem",
              background: "none",
              border: "1px solid #e8824a",
              color: "#c8502a",
              padding: "0.6rem 1.5rem",
              borderRadius: "20px",
              cursor: "pointer",
              fontFamily: "'Georgia', serif",
              fontWeight: "600",
            }}
          >
            ← Back to Login
          </button>
        </div>
      ) : (
        <>
          <Alert type="error" message={error} />
          <form onSubmit={handleSubmit} noValidate>
            <InputField
              label="Email Address"
              type="email"
              placeholder="jane@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoFocus
              autoComplete="email"
            />
            <SubmitButton loading={loading}>Send Reset Link →</SubmitButton>
          </form>
          <p style={{ textAlign: "center", marginTop: "1.25rem", fontSize: "0.88rem", color: "#7a5a3a" }}>
            Remember your password?{" "}
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate("login"); }}>
              Sign in
            </a>
          </p>
        </>
      )}
    </AuthCard>
  );
}
