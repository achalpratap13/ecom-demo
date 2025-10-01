// src/components/ProductDetail.jsx
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((r) => r.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="p-6">Loading…</div>;
  if (!product) return <div className="p-6">Product not found</div>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      <div className="bg-white rounded-2xl p-6 shadow">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-96 object-contain"
        />
        <div className="mt-4 grid grid-cols-4 gap-2">
          {product.images &&
            product.images.slice(0, 4).map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`img-${i}`}
                className="h-20 object-cover rounded"
              />
            ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow">
        <h2 className="text-2xl font-bold">{product.title}</h2>
        <div className="text-sm text-gray-500 mb-4">
          {product.brand} · {product.category}
        </div>
        <div className="text-3xl font-bold mb-4">
          ₹{Math.round(product.price * 80)}
        </div>
        <div className="mb-4 text-gray-700">{product.description}</div>
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-5 py-3 bg-indigo-600 text-white rounded-lg font-semibold"
          >
            Add to cart
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-5 py-3 border rounded-lg"
          >
            Wishlist
          </motion.button>
        </div>
        <div className="mt-6 text-sm text-gray-500">
          Stock: {product.stock} · Rating: {product.rating}
        </div>
      </div>
    </motion.div>
  );
}
