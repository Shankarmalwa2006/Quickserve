import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import "./ForgotPassword.css";

function ForgotPassword({ openAuth }) {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (newPassword.length < 8) {
      setStatus({
        type: "error",
        message: "Password must be at least 8 characters long.",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setStatus({
        type: "error",
        message: "Passwords do not match.",
      });
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to reset password.");
      }

      setStatus({
        type: "success",
        message: "Password updated successfully! You can now sign in.",
      });
      setEmail("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="info-page">
      <section className="reset-card">
        <div className="reset-icon">
          <LockKeyhole size={28} />
        </div>

        <h1>Reset Password</h1>
        <p className="reset-subtitle">
          Enter your registered QuickServe email address and set a new password
          for your account.
        </p>

        <form className="reset-form" onSubmit={handleSubmit}>
          <label className="reset-field">
            Registered Email
            <div className="reset-input-wrap">
              <Mail size={18} />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </label>

          <label className="reset-field">
            New Password
            <div className="reset-input-wrap">
              <LockKeyhole size={18} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Minimum 8 characters"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength={8}
                required
              />
              <button
                type="button"
                className="reset-eye-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>

          <label className="reset-field">
            Confirm New Password
            <div className="reset-input-wrap">
              <LockKeyhole size={18} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                minLength={8}
                required
              />
            </div>
          </label>

          {status.message && (
            <div
              className={`reset-status ${
                status.type === "success" ? "success" : "error"
              }`}
              role="status"
            >
              {status.type === "success" ? (
                <CheckCircle2 size={18} />
              ) : (
                <AlertCircle size={18} />
              )}
              <span>{status.message}</span>
            </div>
          )}

          <button
            type="submit"
            className="button button-primary reset-submit-btn"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Password"}
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="reset-footer">
          <button
            type="button"
            className="reset-login-link"
            onClick={() => openAuth("login", "customer")}
          >
            Remember your password? Sign In
          </button>
          <Link to="/" className="reset-back-link">
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ForgotPassword;