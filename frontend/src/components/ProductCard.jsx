import { useCart } from "../context/CartContext.jsx";
import { money } from "../utils.js";

export default function ProductCard({ product }) {
  const { dispatch } = useCart();
  return (
    <article className="product">
      <div className="product-img" style={{ background: product.tone || "#CFE3DA" }}>
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} />
        ) : (
          <span aria-hidden="true">{product.emoji || "📦"}</span>
        )}
      </div>
      <div className="product-body">
        <p className="muted">{product.category}</p>
        <h3>{product.name}</h3>
        <div className="product-foot">
          <strong>{money(product.price)}</strong>
          <button className="btn small" onClick={() => dispatch({ type: "add", product })}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
