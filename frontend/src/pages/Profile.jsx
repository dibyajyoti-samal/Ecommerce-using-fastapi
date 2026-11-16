import { useState } from "react";
import { Link } from "react-router-dom";
import { getUser } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Profile() {
  const { user, signOut } = useAuth();
  const [id, setId] = useState("");
  const [found, setFound] = useState(null);
  const [error, setError] = useState("");

  async function lookup(e) {
    e.preventDefault();
    setError(""); setFound(null);
    try {
      const u = await getUser(id);
      if (!u) setError(`No user with ID ${id}. Check the number and try again.`);
      else setFound({ ...u, id: u.id ?? id });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page narrow">
      <h1>Profile</h1>

      {user ? (
        <div className="card">
          <h2>{user.first_name} {user.last_name}</h2>
          <p>{user.email}</p>
          <p className="muted">User ID {user.id}</p>
          <button className="btn ghost" onClick={signOut}>Sign out</button>
        </div>
      ) : (
        <p className="empty">You're not signed in on this browser. <Link to="/register">Create an account</Link> or look one up below.</p>
      )}

      <h2>Find a user by ID</h2>
      <form className="inline" onSubmit={lookup}>
        <input type="number" min="1" value={id} onChange={(e) => setId(e.target.value)} placeholder="User ID" required aria-label="User ID" />
        <button className="btn">Find user</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
      {found && (
        <div className="card">
          <h2>{found.first_name} {found.last_name}</h2>
          <p>{found.email}</p>
          <p className="muted">User ID {found.id}</p>
        </div>
      )}
    </main>
  );
}
