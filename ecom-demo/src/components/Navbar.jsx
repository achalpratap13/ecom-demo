import { Link } from "react-router-dom";
import { getToken } from "./PrivateRoute";
import { motion } from "framer-motion";

export default function Navbar({ onLogout }) {
  const token = getToken();
  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-pink-500 text-white px-6 py-4 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold">E</div>
          <div className="text-xl font-semibold">E‑Mart</div>
        </Link>
        <div className="flex items-center gap-4">
          <motion.div whileHover={{ scale: 1.1 }}>
            <Link to="/products">All Products</Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }}>
            <Link to="/categories">Categories</Link>
          </motion.div>
          {token ? (
            <motion.button whileHover={{ scale: 1.05 }} onClick={onLogout} className="ml-4 bg-white/20 px-3 py-1 rounded">Logout</motion.button>
          ) : (
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link to="/login" className="ml-4 bg-white/20 px-3 py-1 rounded">Login</Link>
            </motion.div>
          )}
        </div>
      </div>
    </nav>
  );
}
