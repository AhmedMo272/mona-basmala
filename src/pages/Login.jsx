import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (user === "Nour2022" && pass === "NMB@2022") {
      navigate("/admin");
    } else {
      alert("Wrong credentials ❌");
    }
  };

  return (
    <div className="min-h-screen bg-[#fef7ff] flex items-center justify-center px-4">
      {/* 🎨 Background Glow */}
      <div className="fixed top-[-100px] right-[-100px] w-[300px] h-[300px] bg-[#e040a0]/20 rounded-full blur-[120px]" />
      <div className="fixed bottom-[-100px] left-[-100px] w-[250px] h-[250px] bg-[#7c52aa]/20 rounded-full blur-[120px]" />

      {/* 💖 Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md bg-white p-8 rounded-[30px] shadow-[0_20px_40px_rgba(224,64,160,0.15)]"
      >
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-[#e040a0]">Welcome Back</h2>
          <p className="text-gray-500 mt-2">Login to your dashboard</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Username"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            className="px-5 py-3 rounded-full bg-[#f3f0f7] focus:outline-none focus:ring-2 focus:ring-[#e040a0]/40"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            className="px-5 py-3 rounded-full bg-[#f3f0f7] focus:outline-none focus:ring-2 focus:ring-[#e040a0]/40"
            required
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="mt-4 py-3 rounded-full text-white font-semibold bg-gradient-to-r from-[#e040a0] to-[#7c52aa] shadow-[0_10px_30px_rgba(224,64,160,0.3)]"
          >
            Login
          </motion.button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Mona & Basmala Admin Panel
        </p>
      </motion.div>
    </div>
  );
}
