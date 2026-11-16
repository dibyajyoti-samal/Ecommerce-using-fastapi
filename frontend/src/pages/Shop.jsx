import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../api.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [sample, setSample] = useState(false);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    getProducts().then(({ products, sample }) => {
      setProducts(products);
      setSample(sample);
      setLoading(false);
    });
  }, []);

  const categories = useMemo(() => ["All", ...new Set(products.map((p) => p.category))], [products]);
  const visible = products.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <h1>Pick it up.<br />We'll carry it over.</h1>
          <p>Headphones to notebooks, all in one basket. Free delivery on orders above ₹999.</p>
        </div>
        <div className="tag" aria-hidden="true"><span>₹999+</span>ships free</div>
      </section>

      <section className="page">
        {sample && (
          <p className="notice">
            Showing sample products. They'll be replaced automatically once your API serves <code>GET /Product/</code>.
          </p>
        )}

        <div className="toolbar">
          <div className="chips" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button key={c} className={`chip ${c === category ? "on" : ""}`} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            aria-label="Search products"
          />
        </div>

        {loading ? (
          <p className="muted">Loading products…</p>
        ) : visible.length === 0 ? (
          <p className="empty">Nothing matches “{query}”. Try another word or pick All.</p>
        ) : (
          <div className="grid">
            {visible.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>
    </main>
  );
}
