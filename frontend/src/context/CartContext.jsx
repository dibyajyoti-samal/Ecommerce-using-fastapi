import { createContext, useContext, useEffect, useReducer } from "react";

const CartContext = createContext(null);

function reducer(items, action) {
  switch (action.type) {
    case "add": {
      const found = items.find((i) => i.product.id === action.product.id);
      return found
        ? items.map((i) => (i === found ? { ...i, qty: i.qty + 1 } : i))
        : [...items, { product: action.product, qty: 1 }];
    }
    case "change":
      return items
        .map((i) => (i.product.id === action.id ? { ...i, qty: i.qty + action.delta } : i))
        .filter((i) => i.qty > 0);
    case "remove":
      return items.filter((i) => i.product.id !== action.id);
    case "clear":
      return [];
    default:
      return items;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [], () => {
    try { return JSON.parse(localStorage.getItem("cart")) || []; } catch { return []; }
  });

  useEffect(() => localStorage.setItem("cart", JSON.stringify(items)), [items]);

  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.qty * i.product.price, 0);

  return (
    <CartContext.Provider value={{ items, count, total, dispatch }}>{children}</CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
