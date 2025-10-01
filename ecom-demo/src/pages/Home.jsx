// src/pages/Home.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// MotionLink helper for animating Link directly
const MotionLink = motion(Link);

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-b from-indigo-50 to-pink-50 min-h-[60vh] flex items-center"
    >
      <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-6 items-center">
        {/* Left text section */}
        <div>
          <h1 className="text-4xl font-extrabold mb-4">
            Beautiful demo e‑commerce built with React
          </h1>
          <p className="text-gray-600 mb-6">
            Login to explore products. Fake API + localStorage token auth.
          </p>

          <div className="flex gap-3">
            <MotionLink
              to="/products"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-3 bg-indigo-600 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition"
            >
              Browse products
            </MotionLink>

            <MotionLink
              to="/categories"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-3 border rounded-lg font-semibold shadow-sm hover:shadow-md transition"
            >
              View categories
            </MotionLink>
          </div>
        </div>

        {/* Right image section */}
        <div className="hidden md:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&s=abcd"
              alt="store"
              className="w-full rounded-lg h-64 object-cover"
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
