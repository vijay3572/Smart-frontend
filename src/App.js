import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [cart, setCart] = useState([]);

  const isLoggedIn = localStorage.getItem("token");

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };
  const user = JSON.parse(localStorage.getItem("user"));


  return (
    <BrowserRouter>

      {/* 🔥 Navbar only after login */}
      {isLoggedIn && <Navbar cartCount={cart.length} />}

      <Routes>

        {/* ✅ LOGIN PAGE FIRST */}
       <Route path="/" element={user ? <Home /> : <Login />} />
<Route path="/register" element={<Register />} />
<Route path="/login" element={<Login />} />

        {/* 🔒 PROTECTED PAGES */}
        <Route
          path="/"
          element={isLoggedIn ? <Home /> : <Navigate to="/login" />}
        />

        <Route
          path="/products"
          element={isLoggedIn ? <Products addToCart={addToCart} /> : <Navigate to="/login" />}
        />

        <Route
          path="/product/:id"
          element={isLoggedIn ? <ProductDetails addToCart={addToCart} /> : <Navigate to="/login" />}
        />

        <Route
          path="/cart"
          element={isLoggedIn ? <Cart cart={cart} removeFromCart={removeFromCart} /> : <Navigate to="/login" />}
        />

        <Route
          path="/checkout"
          element={isLoggedIn ? <Checkout cartItems={cart} setCart={setCart} /> : <Navigate to="/login" />}
        />

        <Route
          path="/contact"
          element={isLoggedIn ? <Contact /> : <Navigate to="/login" />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;