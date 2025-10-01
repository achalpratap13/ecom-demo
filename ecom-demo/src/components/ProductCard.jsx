import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ProductCard({ product }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="group block bg-white rounded-2xl shadow hover:shadow-lg overflow-hidden"
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative h-44 bg-gray-50 flex items-center justify-center">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-40 object-contain transform group-hover:scale-105 transition"
          />
        </div>
        <div className="p-4">
          <div className="font-semibold truncate">{product.title}</div>
          <div className="text-sm text-gray-500">{product.brand}</div>
          <div className="mt-2 flex items-center justify-between">
            <div className="text-lg font-bold">₹{Math.round(product.price * 80)}</div>
            <div className="text-sm text-green-600">{product.rating} ★</div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
