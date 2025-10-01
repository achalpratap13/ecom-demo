import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { motion } from "framer-motion";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(24);

  useEffect(()=>{
    setLoading(true);
    fetch(`https://dummyjson.com/products?limit=${limit}`)
      .then(r=>r.json())
      .then(data=>setProducts(data.products || []))
      .finally(()=>setLoading(false));
  }, [limit]);

  const filtered = products.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()));

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">All Products</h1>
          <p className="text-gray-500">Click product for details</p>
        </div>
        <div className="flex items-center gap-3">
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search" className="p-2 border rounded-md" />
          <select value={limit} onChange={e=>setLimit(Number(e.target.value))} className="p-2 border rounded-md">
            <option value={12}>12</option>
            <option value={24}>24</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20">
          <motion.div animate={{ rotate:360 }} transition={{ repeat:Infinity, duration:1 }} className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full mx-auto"/>
        </div>
      ) : (
        <motion.div initial="hidden" animate="visible" variants={{ visible:{ transition:{ staggerChildren:0.1 }}}} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map(p=>(
            <motion.div key={p.id} variants={{ hidden:{ opacity:0, y:20 }, visible:{ opacity:1, y:0 } }}>
              <ProductCard product={p} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
