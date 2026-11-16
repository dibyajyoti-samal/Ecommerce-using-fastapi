import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { count } = useCart();
  const { user } = useAuth();
  return (
    <header className="nav">
      <Link to="/" className="brand">haat</Link>
      <nav>
        <NavLink to="/" end>Shop</NavLink>
        {user ? (
          <NavLink to="/profile">{user.first_name}</NavLink>
        ) : (
          <NavLink to="/register">Create account</NavLink>
        )}
        <NavLink to="/cart" className="cart-link">
          Cart <span className="badge" aria-label={`${count} items`}>{count}</span>
        </NavLink>
      </nav>
    </header>
  );
}
