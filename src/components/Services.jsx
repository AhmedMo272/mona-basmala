import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const services = [
  { name: "Hair Treatment", price: "1500 - 6000 EGP" },
  { name: "Argan Treatment", price: "1500 - 6000 EGP" },
  { name: "Caviar Treatment", price: "1500 - 6000 EGP" },
  { name: "Botox Treatment", price: "1500 - 6000 EGP" },
];

export default function Services() {
  const navigate = useNavigate();

  return (
    <section id="services" className="py-20 text-center bg-[#fef7ff]">
      <h2 className="text-3xl font-bold mb-10">Our Services</h2>

      <div className="flex flex-wrap justify-center gap-6">
        {services.map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-2xl w-64 shadow-[0_10px_25px_rgba(224,64,160,0.15)]"
          >
            <h3 className="font-bold text-lg">{s.name}</h3>
            <p className="text-[#7c52aa] mt-2">{s.price}</p>

            <button
              onClick={() => navigate("/booking")}
              className="mt-4 bg-[#e040a0] text-white px-4 py-2 rounded-full"
            >
              Book
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
