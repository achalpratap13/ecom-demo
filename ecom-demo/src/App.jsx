import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import PrivateRoute, { getToken } from "./components/PrivateRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Categories from "./pages/Categories";
import CategoryView from "./pages/CategoryView";

export default function App() {
  const navigate = useNavigate();
  function handleLogout(){
    localStorage.removeItem("ecom_demo_token");
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/products" element={<PrivateRoute><Products /></PrivateRoute>} />
        <Route path="/product/:id" element={<PrivateRoute><ProductDetail /></PrivateRoute>} />
        <Route path="/categories" element={<PrivateRoute><Categories /></PrivateRoute>} />
        <Route path="/category/:name" element={<PrivateRoute><CategoryView /></PrivateRoute>} />
        <Route path="*" element={<div className="p-6">404 — Page not found</div>} />
      </Routes>
    </div>
  );
}
