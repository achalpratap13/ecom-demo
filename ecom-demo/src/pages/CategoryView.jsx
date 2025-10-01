import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { motion } from "framer-motion";

export default function CategoryView() {
  const { name } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    setLoading(true);
    fetch(`https://dummyjson.com/products/category/${encodeURIComponent(name)}`)
      .then(r=>r.json())
      .then(data=>setProducts(data.products || []))
      .finally(()=>setLoading(false));
  }, [name]);

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold capitalize">{name}</h1>
        <div className="text-gray-500">{products.length} products</div>
      </div>
      {loading ? <div>Loading…</div> : (
        <motion.div initial="hidden" animate="visible" variants={{ visible:{ transition:{ staggerChildren:0.1 }}}} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(p=>(
            <motion.div key={p.id} variants={{ hidden:{opacity:0, y:20}, visible:{opacity:1, y:0} }}>
              <ProductCard product={p}/>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
