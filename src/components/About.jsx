import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-16 bg-[#fef7ff]">
      <div className="flex flex-col md:flex-row items-center gap-12">
        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <img
            src="/about.jpg"
            alt=""
            className="w-[350px] md:w-[420px] rounded-[30px] shadow-[0_20px_40px_rgba(0,0,0,0.08)]"
          />

          {/* floating badge */}
          <div className="absolute -bottom-6 -right-6 bg-white px-6 py-3 rounded-full shadow-lg text-sm font-semibold text-[#e040a0]">
            Since 2010 ✨
          </div>
        </motion.div>

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-lg"
        >
          <p className="text-sm text-[#7c52aa] mb-2 tracking-wide">OUR STORY</p>

          <h2 className="text-4xl font-bold leading-tight mb-4">
            Crafting Beauty Since <span className="text-[#e040a0]">2010</span>
          </h2>

          <p className="text-gray-600 mb-6 leading-relaxed">
            At Mona & Basmala, we believe beauty is more than appearance — it’s
            confidence, elegance, and self-expression. Our mission is to deliver
            premium hair care experiences using the finest products and
            techniques.
          </p>

          {/* FEATURES */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-[#e040a0]">✔</span>
              <p className="text-gray-700 text-sm">1000+ satisfied clients</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[#7c52aa]">✔</span>
              <p className="text-gray-700 text-sm">Premium organic products</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[#0096cc]">✔</span>
              <p className="text-gray-700 text-sm">Luxury salon experience</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
