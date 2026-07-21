import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { name: "Home", path: "/" },
    { name: "Booking", path: "/booking" },
    { name: "Admin", path: "/login" },
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/60 border-b border-white/20">
      <div className="flex justify-between items-center px-10 py-4">
        {/* LOGO */}
        <motion.h1
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold bg-gradient-to-r from-[#e040a0] to-[#7c52aa] bg-clip-text text-transparent cursor-pointer"
        >
          Mona&Basmala
        </motion.h1>

        {/* LINKS */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((link, i) => (
            <Link key={i} to={link.path}>
              <motion.span
                whileHover={{ y: -2 }}
                className={`relative px-2 py-1 transition ${
                  location.pathname === link.path
                    ? "text-[#e040a0]"
                    : "text-gray-700"
                }`}
              >
                {link.name}

                {/* ACTIVE UNDERLINE */}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="underline"
                    className="absolute left-0 bottom-0 w-full h-[2px] bg-[#e040a0] rounded-full"
                  />
                )}
              </motion.span>
            </Link>
          ))}
        </div>

        {/* CTA BUTTON */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/booking")}
          className="bg-[#e040a0] text-white px-6 py-2 rounded-full font-semibold shadow-[0_6px_20px_rgba(224,64,160,0.4)]"
        >
          Book Now
        </motion.button>
      </div>
    </nav>
  );
}
