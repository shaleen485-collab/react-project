import { Routes, Route, Link } from "react-router-dom";
import { useState } from "react";

import Ecom from "./components/Ecom";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import "./layout.css";

function App() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* TOP BAR */}
      <div className="topbar">
        <button className="menu-btn" onClick={() => setOpen(!open)}>
          ☰
        </button>

        <h2 className="brand">SmartStore</h2>

        {/* CART BUTTON (UNCHANGED LOGIC) */}
        <Link to="/cart" className="cart-btn">
          🛒 Cart
        </Link>
      </div>

      {/* SIDEBAR */}
      <div className={`sidebar ${open ? "open" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/cart" onClick={() => setOpen(false)}>Cart</Link>
        <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
        <Link to="/signup" onClick={() => setOpen(false)}>Signup</Link>
      </div>

      {/* OVERLAY (click to close) */}
      {open && <div className="overlay" onClick={() => setOpen(false)} />}

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Ecom />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </>
  );
}

export default App;
