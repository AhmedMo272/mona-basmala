import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import heroImage from "../assets/images/img1.jpg";

export default function Hero() {
  const navigate = useNavigate();

  const handleStoryClick = () => {
    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      className="min-h-screen relative flex items-center px-10"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* TEXT */}
      <div className="relative z-10 max-w-2xl">
        <div className="bg-black/70 backdrop-blur-xl border border-white/10 rounded-[40px] p-12 shadow-2xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm mb-2 text-gray-200 font-medium tracking-wider"
          >
            ESTABLISHED LUXURY SINCE 2010
          </motion.p>

          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl font-bold leading-tight text-white"
          >
            Elevate Your <span className="text-[#e040a0]">Signature</span> Look.
          </motion.h1>

          <p className="mt-4 text-gray-200 text-lg">
            Experience the pinnacle of hair artistry and beauty care.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <button
              onClick={() => navigate("/booking")}
              className="bg-[#e040a0] text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition"
            >
              View Treatments
            </button>

            <button
              className="bg-white text-gray-800 px-6 py-3 rounded-full shadow-lg hover:scale-105 transition"
              onClick={handleStoryClick}
            >
              Our Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
