// All calls to the FastAPI backend live here.
// Dev: base is "" and Vite proxies /User and /Product to FastAPI.
// Prod: set VITE_API_BASE to your API origin (and enable CORS in FastAPI).
const BASE = import.meta.env.VITE_API_BASE || "";

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error("Can't reach the server. Start FastAPI with: uvicorn app.main:app --reload");
  }
  if (!res.ok) {
    let detail = "";
    try {
      const body = await res.json();
      detail = typeof body.detail === "string" ? body.detail : "";
    } catch { /* ignore */ }
    throw new Error(detail || `Request failed (${res.status})`);
  }
  return res.json();
}

// POST /User/register
export const registerUser = (data) =>
  request("/User/register", { method: "POST", body: JSON.stringify(data) });

// GET /User/getUser/{id}
export const getUser = (id) => request(`/User/getUser/${id}`);

// POST /User/login
export const loginUser = (data) =>
  request("/User/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
// GET /Product/  -- your Product router is empty today, so this falls back to
// sample data. Once the endpoint exists the real list is used automatically.
export async function getProducts() {
  try {
    const list = await request("/Product/");
    if (Array.isArray(list) && list.length) return { products: list, sample: false };
  } catch { /* fall through */ }
  const { SAMPLE_PRODUCTS } = await import("./data/products.js");
  return { products: SAMPLE_PRODUCTS, sample: true };
}
