import { useState } from "react";
import { motion } from "framer-motion";

const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    location: "",
    date: "",
    time: "",
    notes: "",
    receipt: "",
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const API =
    "https://script.google.com/macros/s/AKfycbxqElLCVsQWbvrSN4I0Pa4uJqYTX7LEzeSlXss79e2uv4rDYXuGjvuQeFvlI1vs0weX4Q/exec";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const timeSlots = ["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM"];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.location) {
      alert("Please select location (Salon or Home) 💇‍♀️🏠");
      return;
    }

    if (!file) {
      alert("Please upload your payment screenshot.");
      return;
    }

    setLoading(true);

    try {
      const receiptBase64 = await toBase64(file);

      const response = await fetch(API, {
        method: "POST",
        body: JSON.stringify({
          ...form,
          receipt: receiptBase64,
        }),
      });

      if (!response.ok) {
        const text = await response.text();
        console.error("Booking POST failed:", response.status, text);
        throw new Error("Booking request failed");
      }

      setShowSuccess(true);

      setForm({
        name: "",
        phone: "",
        service: "",
        location: "",
        date: "",
        time: "",
        notes: "",
        receipt: "",
      });

      setFile(null);
      setPreview(null);
    } catch (err) {
      alert("Something went wrong ❌");
    }

    setLoading(false);
  };

  return (
    <section className="min-h-screen bg-[#fef7ff] flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-white rounded-[30px] p-8 md:p-10 w-full max-w-2xl shadow-[0_20px_50px_rgba(224,64,160,0.15)]"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
          Book Your <span className="text-[#e040a0]">Glow Session</span>
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Name */}
          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="p-3 rounded-full bg-[#fde7f3] outline-none focus:ring-2 focus:ring-[#e040a0]"
          />

          {/* Phone */}
          <input
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
            className="p-3 rounded-full bg-[#fde7f3] outline-none focus:ring-2 focus:ring-[#e040a0]"
          />

          {/* Service */}
          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            required
            className="p-3 rounded-full bg-[#f3e8ff] outline-none"
          >
            <option value="">Select Service</option>
            <option>Hair Treatment</option>
            <option>Argan Treatment</option>
            <option>Caviar Treatment</option>
            <option>Botox Treatment</option>
          </select>

          {/* Location */}
          <div className="flex gap-3 mt-2">
            {["Salon", "Home"].map((loc) => (
              <motion.button
                key={loc}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setForm({ ...form, location: loc })}
                className={`flex-1 py-3 rounded-full font-medium transition ${
                  form.location === loc
                    ? "bg-[#e040a0] text-white shadow-[0_6px_20px_rgba(224,64,160,0.3)]"
                    : "bg-[#fde7f3] text-gray-600 hover:scale-105"
                }`}
              >
                {loc === "Salon" ? "In Salon 💇‍♀️" : "At Home 🏠"}
              </motion.button>
            ))}
          </div>

          {/* Date */}
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            className="p-3 rounded-full bg-[#e6f7ff] outline-none"
          />

          {/* Time */}
          <select
            name="time"
            value={form.time}
            onChange={handleChange}
            required
            className="p-3 rounded-full bg-[#e6f7ff] outline-none"
          >
            <option value="">Select Time</option>
            {timeSlots.map((t, i) => (
              <option key={i}>{t}</option>
            ))}
          </select>

          {/* Notes */}
          <textarea
            name="notes"
            placeholder="Notes (optional)"
            value={form.notes}
            onChange={handleChange}
            className="p-3 rounded-2xl bg-[#fde7f3] outline-none h-24 resize-none"
          />

          {/* Upload Receipt */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-600">
              Upload Payment Screenshot (required)
            </label>

            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                required
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <div
                className={`p-4 rounded-2xl border-2 ${
                  file
                    ? "border-[#4ade80] bg-[#ecfdf5]"
                    : "border-dashed border-[#d1d5db] bg-[#f9fafb]"
                } text-center transition`}
              >
                {file ? (
                  <span className="font-medium text-[#166534]">
                    📎 {file.name}
                  </span>
                ) : (
                  <span className="text-gray-500">
                    Click to upload screenshot
                  </span>
                )}
              </div>
            </div>

            {preview && (
              <img
                src={preview}
                alt="preview"
                className="w-32 h-32 object-cover rounded-2xl mt-2"
              />
            )}
          </div>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
            className="mt-4 bg-[#e040a0] text-white py-3 rounded-full shadow-[0_6px_20px_rgba(224,64,160,0.3)] disabled:opacity-50"
          >
            {loading ? "Processing..." : "Confirm Booking"}
          </motion.button>
        </form>
      </motion.div>

      {/* SUCCESS */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-8 rounded-[30px] text-center"
          >
            <h2 className="text-2xl font-bold text-[#e040a0] mb-3">
              Booking Confirmed 💖
            </h2>
            <p className="text-gray-600 mb-4">
              Your appointment has been successfully booked!
            </p>

            <button
              onClick={() => setShowSuccess(false)}
              className="bg-[#7c52aa] text-white px-6 py-2 rounded-full"
            >
              OK
            </button>
          </motion.div>
        </div>
      )}
    </section>
  );
}
