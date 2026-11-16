import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { money } from "../utils.js";

export default function Cart() {
  const { items, total, dispatch } = useCart();
  const [placed, setPlaced] = useState(false);

  if (placed) {
    return (
      <main className="page narrow">
        <h1>Order placed</h1>
        <p>Thanks for shopping. This is a demo checkout: there's no orders endpoint in the API yet, so nothing was saved.</p>
        <Link className="btn" to="/">Keep shopping</Link>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="page narrow">
        <h1>Your cart</h1>
        <p className="empty">Your cart is empty. Add something from the shop to get started.</p>
        <Link className="btn" to="/">Browse products</Link>
      </main>
    );
  }

  return (
    <main className="page narrow">
      <h1>Your cart</h1>
      <ul className="lines">
        {items.map(({ product, qty }) => (
          <li key={product.id}>
            <div className="line-img" style={{ background: product.tone || "#CFE3DA" }}>{product.emoji || "📦"}</div>
            <div className="line-info">
              <strong>{product.name}</strong>
              <span className="muted">{money(product.price)} each</span>
            </div>
            <div className="qty">
              <button aria-label={`Remove one ${product.name}`} onClick={() => dispatch({ type: "change", id: product.id, delta: -1 })}>−</button>
              <span>{qty}</span>
              <button aria-label={`Add one ${product.name}`} onClick={() => dispatch({ type: "change", id: product.id, delta: 1 })}>+</button>
            </div>
            <strong className="line-total">{money(product.price * qty)}</strong>
            <button className="link-btn" onClick={() => dispatch({ type: "remove", id: product.id })}>Remove</button>
          </li>
        ))}
      </ul>
      <div className="summary">
        <span>Total</span>
        <strong>{money(total)}</strong>
      </div>
      <button className="btn wide" onClick={() => { dispatch({ type: "clear" }); setPlaced(true); }}>
        Place order
      </button>
    </main>
  );
}
