import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

const empty = { first_name: "", last_name: "", email: "", password: "", conpassword: "" };

export default function Register() {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (form.password !== form.conpassword) return setError("Passwords don't match. Re-enter both.");
    setBusy(true);
    try {
      const user = await registerUser(form);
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
      <h1>Create your account</h1>
      <form className="form" onSubmit={submit}>
        <div className="row">
          <label>First name<input value={form.first_name} onChange={set("first_name")} required autoComplete="given-name" /></label>
          <label>Last name<input value={form.last_name} onChange={set("last_name")} required autoComplete="family-name" /></label>
        </div>
        <label>Email<input type="email" value={form.email} onChange={set("email")} required autoComplete="email" /></label>
        <label>Password<input type="password" value={form.password} onChange={set("password")} minLength={6} required autoComplete="new-password" /></label>
        <label>Confirm password<input type="password" value={form.conpassword} onChange={set("conpassword")} minLength={6} required autoComplete="new-password" /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn wide" disabled={busy}>{busy ? "Creating account…" : "Create account"}</button>
      </form>
      <p className="muted">Already registered? <Link to="/profile">Look up your profile</Link></p>
    </main>
  );
}
