import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Shop from "./pages/Shop.jsx";
import Cart from "./pages/Cart.jsx";
import Register from "./pages/Register.jsx";
import Profile from "./pages/Profile.jsx";
import Login  from "./pages/Login.jsx";


export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/home" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login"   element={<Login />} />
        <Route path="*" element={<main className="page"><h1>Page not found</h1></main>} />
      </Routes>
      <footer className="footer">Haat — a FastAPI + React practice store.</footer>
    </>
  );
}
