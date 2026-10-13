import { useState, type FormEvent } from "react";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { toast } from "sonner";

import { useAdminAuth } from "../../hooks/useAdminAuth";

import "../../styles/AdminLoginPage.css";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    login,
    isAuthenticated,
    isLoading,
  } = useAdminAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Retour vers la page initialement demandée
  const from = location.state?.from?.pathname;

  const redirectTo =
    typeof from === "string" &&
    from.startsWith("/admin") &&
    !from.startsWith("//") &&
    from !== "/admin/login"
      ? from
      : "/admin";

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      await login({
        email: email.trim(),
        password,
      });

      toast.success("Welcome back!");

      navigate(redirectTo, {
        replace: true,
      });
    } catch {
      toast.error("Unable to sign in. Please check your credentials.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <main className="admin-login-loading">
        <p>Checking your session...</p>
      </main>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <main className="admin-login-page">
      <div className="admin-login-container">
        <header className="admin-login-brand">
          <h1>Villa Platane</h1>
          <p>Property Management</p>
        </header>

        <section
          className="admin-login-card"
          aria-labelledby="admin-login-title"
        >
          <div className="admin-login-heading">
            <div
              className="admin-login-icon"
              aria-hidden="true"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect
                  x="4"
                  y="10"
                  width="16"
                  height="11"
                  rx="2"
                />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                <path d="M12 14v3" />
              </svg>
            </div>

            <h2 id="admin-login-title">
              Welcome back
            </h2>

            <p>
              Sign in to manage Villa Platane
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="admin-login-field">
              <label htmlFor="admin-email">
                Email address
              </label>

              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="username"
                placeholder="Enter your email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                maxLength={191}
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="admin-login-field">
              <label htmlFor="admin-password">
                Password
              </label>

              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                minLength={8}
                maxLength={128}
                required
                disabled={isSubmitting}
              />
            </div>

            <button
              type="submit"
              className="admin-login-submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Signing in..."
                : "Sign in"}
            </button>
          </form>

          <p className="admin-login-notice">
            Private administration area
          </p>
        </section>

        <Link
          to="/"
          className="admin-login-back"
        >
          ← Back to website
        </Link>
      </div>
    </main>
  );
}