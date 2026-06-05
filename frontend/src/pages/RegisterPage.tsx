import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import { AuthCard, AuthFooter, AuthForm, AuthPage } from "../components/layout/AuthLayout";
import { Button, ErrorText, LogoLink, Muted } from "../components/ui";
import { useAuth } from "../context/AuthContext";
import { ApiError } from "../lib/api";

export default function RegisterPage() {
  const { register, user, loading } = useAuth();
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
      await register({ email, password });
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Registration failed");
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
        <h1>Create account</h1>
        <Muted as="p">Start processing documents in minutes</Muted>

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
              minLength={8}
              autoComplete="new-password"
            />
          </label>
          {error && <ErrorText>{error}</ErrorText>}
          <Button type="submit" $variant="primary" disabled={submitting}>
            {submitting ? "Creating account..." : "Create account"}
          </Button>
        </AuthForm>

        <AuthFooter>
          Already have an account? <Link to="/login">Sign in</Link>
        </AuthFooter>
      </AuthCard>
    </AuthPage>
  );
}
