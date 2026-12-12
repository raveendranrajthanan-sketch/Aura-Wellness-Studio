
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AuthShell({ title, eyebrow, children }) {
  return (
    <main className="section-pad">
      <div className="container auth-container">
        <section className="auth-card">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          {children}
        </section>
      </div>
    </main>
  );
}

// ==========================================
// CUSTOMER LOGIN
// ==========================================

export function CustomerLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/my-bookings";

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");

    const { error } = await signIn({ email, password });

    setBusy(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate(from, { replace: true });
  };

  return (
    <AuthShell eyebrow="WELCOME BACK" title="Customer login">
      <form onSubmit={submit} className="auth-form">
        <label>
          Email address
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

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        <button className="button" disabled={busy}>
          {busy ? "Signing in..." : "Login to your account"}
        </button>
      </form>

      <p className="auth-switch">
        New to Aura? <Link to="/register">Create an account</Link>
      </p>

      <p className="auth-switch">
        <Link to="/admin/login">Admin login</Link>
      </p>
    </AuthShell>
  );
}

// ==========================================
// CUSTOMER REGISTER
// ==========================================

export function CustomerRegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const { signUp } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    setBusy(true);
    setError("");

    const { error } = await signUp({
      fullName: name,
      email,
      password
    });

    setBusy(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate("/my-bookings", { replace: true });
  };

  return (
    <AuthShell eyebrow="JOIN AURA" title="Create your account">
      <form onSubmit={submit} className="auth-form">
        <label>
          Full name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            minLength={2}
            maxLength={50}
            autoComplete="name"
          />
        </label>

        <label>
          Email address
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

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        <button className="button" disabled={busy}>
          {busy ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="auth-switch">
        Already registered? <Link to="/login">Login</Link>
      </p>
    </AuthShell>
  );
}

// ==========================================
// ADMIN LOGIN
// ==========================================

export function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const { signIn, signOut } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    setBusy(true);
    setError("");

    const { data, error } = await signIn({ email, password });

    if (error) {
      setError(error.message);
      setBusy(false);
      return;
    }

    if (data?.role !== "admin") {
      await signOut();
      setError("This account does not have administrator access.");
      setBusy(false);
      return;
    }

    setBusy(false);
    navigate("/admin");
  };

  return (
    <AuthShell eyebrow="AURA MANAGEMENT" title="Admin login">
      <form onSubmit={submit} className="auth-form">
        <label>
          Admin email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="username"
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

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        <button className="button" disabled={busy}>
          {busy ? "Signing in..." : "Admin login"}
        </button>
      </form>

      <p className="auth-switch">
        <Link to="/login">Customer login</Link>
      </p>
    </AuthShell>
  );
}
