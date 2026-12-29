import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

const empty = {
  email: "",
  password: "",
};

export default function Login() {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const { signIn } = useAuth();
  const navigate = useNavigate();

  const set = (key) => (e) => {
    setForm({
      ...form,
      [key]: e.target.value,
    });
  };

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      const user = await loginUser(form);

      signIn(user);

      navigate("/profile");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="page narrow">
      <h1>Welcome Back</h1>

      <p className="muted">
        Login to access your account.
      </p>

      <form className="form" onSubmit={submit}>
        <label>
          Email
          <input
            type="email"
            value={form.email}
            onChange={set("email")}
            required
            autoComplete="email"
            placeholder="Enter your email"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={form.password}
            onChange={set("password")}
            required
            autoComplete="current-password"
            placeholder="Enter your password"
          />
        </label>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <button className="btn wide" disabled={busy}>
          {busy ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="muted">
        Don't have an account?{" "}
        <Link to="/register">Create an account</Link>
      </p>
    </main>
  );
}
