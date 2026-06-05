import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import { AuthCard, AuthFooter, AuthForm, AuthPage } from "../components/layout/AuthLayout";
import { Button, ErrorText, LogoLink, Muted } from "../components/ui";
import { useAuth } from "../context/AuthContext";
import { ApiError } from "../lib/api";

export default function LoginPage() {
  const { login, user, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await login({ email, password });
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Login failed");
    } finally {
      setSubmitting(false);
    }
  }

  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <AuthPage>
      <AuthCard>
        <LogoLink to="/login">OCR Platform</LogoLink>
        <h1>Welcome back</h1>
        <Muted as="p">Sign in to access your documents</Muted>

        <AuthForm onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </label>
          {error && <ErrorText>{error}</ErrorText>}
          <Button type="submit" $variant="primary" disabled={submitting}>
            {submitting ? "Signing in..." : "Sign in"}
          </Button>
        </AuthForm>

        <AuthFooter>
          No account? <Link to="/register">Register</Link>
        </AuthFooter>
      </AuthCard>
    </AuthPage>
  );
}
