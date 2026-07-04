import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const { login } = useAuth();
  const nav = useNavigate();

  /**
   * Обрабатывает отправку формы входа
   * Проверяет заполнение полей email и пароля, выполняет аутентификацию,
   * перенаправляет на страницу профиля при успехе или отображает сообщение об ошибке
   *
   * @param {Event} e - Событие отправки формы
   * @returns {Promise<void>}
   */
  async function submit(e) {
    e.preventDefault();
    setErr("");

    if (!email || !password) {
      setErr("Please fill in all fields");
      return;
    }

    try {
      await login(email, password);
      nav("/profile");
    } catch (e) {
      const code = e.code || e.message || "";

      if (code.includes("auth/user-not-found")) {
        setErr("User with this email not found");
      } else if (code.includes("auth/wrong-password")) {
        setErr("Incorrect password");
      } else if (code.includes("auth/invalid-credential")) {
        setErr("Invalid email or password");
      } else if (code.includes("auth/invalid-email")) {
        setErr("Invalid email format");
      } else if (code.includes("auth/too-many-requests")) {
        setErr("Too many attempts. Please try again later");
      } else {
        setErr("Login failed. Please check your email and password");
      }
    }
  }

  return (
    <main className="auth-wrap">
      <div className="card-white auth-card fade-in">
        <h2>
          Welcome <span className="gradient-text">back</span>
        </h2>
        <form className="contacts-form" onSubmit={submit}>
          <p className="form-title">Sign in to continue reading</p>
          {err && <div className="auth-error">{err}</div>}

          <input
            className="form-input"
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="form-input"
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="btn btn-ghost br-sm border-bold" type="submit">
            Sign in
          </button>

          <p className="auth-foot">
            No account? <Link to="/register">Create one</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
