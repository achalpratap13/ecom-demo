import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    setLoading(true);
    fetch("https://dummyjson.com/products/categories")
      .then(r=>r.json())
      .then(data=>setCategories(data||[]))
      .finally(()=>setLoading(false));
  }, []);

  if(loading) return <div className="p-6">Loading categories…</div>;

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Categories</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map(cat=>(
          <motion.div whileHover={{scale:1.05}} key={cat}>
            <Link to={`/category/${cat}`} className="block bg-white p-4 rounded-xl shadow hover:shadow-lg">
              <div className="capitalize font-semibold">{cat}</div>
              <div className="text-sm text-gray-400 mt-2">View products in {cat}</div>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
