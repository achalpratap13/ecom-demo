import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if(localStorage.getItem("ecom_demo_token")) navigate("/products");
  }, [navigate]);

  function handleSubmit(e){
    e.preventDefault();
    if(!username.trim() || !password.trim()){
      setError("Enter username & password");
      return;
    }
    localStorage.setItem("ecom_demo_token", btoa(`${username}:${Date.now()}`));
    navigate("/products");
  }

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="min-h-[70vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-center mb-4">Welcome back 👋</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="Username" className="w-full p-3 rounded-md border" />
          <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full p-3 rounded-md border" />
          {error && <div className="text-sm text-red-500">{error}</div>}
          <motion.button whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }} className="w-full bg-indigo-600 text-white py-3 rounded-md font-semibold">
            Login
          </motion.button>
        </form>
        <div className="text-xs text-gray-400 mt-4">(Demo auth — any values accepted)</div>
      </div>
    </motion.div>
  );
}
