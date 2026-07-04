import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      await register(email, password);
      nav("/profile");
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-wrap">
      <div className="card-white auth-card fade-in">
        <h2>
          Create <span className="gradient-text">account</span>
        </h2>

        <form
          className="auth-form"
          onSubmit={submit}
          aria-labelledby="form-title"
        >
          <p id="form-title" className="form-title">
            Join NewsFlow — it's fast and free
          </p>

          {err && (
            <div className="auth-error" role="alert">
              {err}
            </div>
          )}

          <label htmlFor="email" className="sr-only">
            Email
          </label>
          <input
            id="email"
            className="form-input"
            type="email"
            required
            aria-required="true"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="password" className="sr-only">
            Password (min 6 characters)
          </label>
          <input
            id="password"
            className="form-input"
            type="password"
            required
            minLength={6}
            aria-required="true"
            aria-describedby="password-hint"
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="btn btn-ghost br-sm border-bold"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating..." : "Sign up"}
          </button>

          <p className="auth-foot">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
