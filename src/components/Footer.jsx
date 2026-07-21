import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Footer() {
  const navigate = useNavigate();

  const handleServicesClick = () => {
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById("services")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
      return;
    }

    document.getElementById("services")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <footer className="bg-[#f3f3f3] mt-20 px-6 md:px-16 py-14">
      <div className="grid md:grid-cols-5 gap-10 items-start">
        {/* ADDRESS */}
        <div>
          <h4 className="font-bold mb-3 text-[#e040a0]">Address</h4>
          <p className="text-sm text-gray-600 leading-6">
            Cairo, Egypt <br />
            Nasr City
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h4 className="font-bold mb-3 text-[#7c52aa]">Links</h4>
          <ul className="text-sm space-y-2 text-gray-600">
            <li>
              <Link to="/" className="hover:text-[#e040a0] cursor-pointer">
                Home
              </Link>
            </li>
            <li>
              <span
                onClick={handleServicesClick}
                className="hover:text-[#e040a0] cursor-pointer"
              >
                Services
              </span>
            </li>
            <li>
              <Link
                to="/booking"
                className="hover:text-[#e040a0] cursor-pointer"
              >
                Book Now
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTACTS */}
        <div>
          <h4 className="font-bold mb-3 text-[#0096cc]">Contacts</h4>
          <p className="text-sm text-gray-600">
            Phone:{" "}
            <a href="tel:01287209465" className="text-[#e040a0] font-semibold">
              01287209465
            </a>
          </p>
        </div>

        {/* FOLLOW US */}
        <div>
          <h4 className="font-bold mb-3 text-[#e040a0]">Follow Us</h4>

          <div className="flex gap-4">
            <motion.a
              whileHover={{ scale: 1.2 }}
              href="https://www.facebook.com/MonaBasmalaa"
              target="_blank"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[#fde7f3] text-[#e040a0] shadow-sm"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.2 }}
              href="https://www.instagram.com/mona_basmala_hair_treatment/"
              target="_blank"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[#ede9fe] text-[#7c52aa] shadow-sm"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </motion.a>
          </div>
        </div>

        {/* MAP */}
        <div className="rounded-2xl overflow-hidden shadow-md">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3282.7237806708804!2d31.3676247!3d30.0481797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583dcfb246943f%3A0xaa8f6f990df2c8ef!2z2LTYqNin2YbYqSDZhNmF2LPYqtmE2LLZhdin2Kog2KfZhNio2YbYp9ihINmIINin2YTYr9mK2YPZiNix!5e1!3m2!1sen!2seg!4v1776122469459!5m2!1sen!2seg"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-[180px] border-0"
          ></iframe>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="text-center text-xs text-gray-500 mt-10">
        © 2026 Mona & Basmala Beauty Center 💖
      </div>
    </footer>
  );
}
