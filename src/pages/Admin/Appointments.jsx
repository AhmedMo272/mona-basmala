import { useMemo, useState } from "react";
import { motion } from "framer-motion";

const getStatusStyle = (status) => {
  const styles = {
    Confirmed: "bg-[#e8f5e9] text-[#2e7d32]",
    Pending: "bg-[#f6f3f4] text-[#6b6b6b]",
    "In Session": "bg-[#fde7f3] text-[#b30069]",
    Cancelled: "bg-[#fdecea] text-[#c62828]",
  };
  return styles[status] || "bg-[#f6f3f4]";
};

const getBookingField = (booking, key, fallbackIndex) => {
  if (!booking) return undefined;
  if (booking[key] !== undefined && booking[key] !== null) return booking[key];
  if (Array.isArray(booking) && typeof fallbackIndex === "number") {
    return booking[fallbackIndex];
  }
  return undefined;
};

const normalizeBooking = (booking) => ({
  id: booking?.id ?? booking?.[0] ?? booking?.name,
  name: getBookingField(booking, "name", 0),
  phone: getBookingField(booking, "phone", 1),
  service: getBookingField(booking, "service", 2),
  date: getBookingField(booking, "date", 3),
  time: getBookingField(booking, "time", 4),
  notes: getBookingField(booking, "notes", 5),
  location: getBookingField(booking, "location", 6),
  status:
    getBookingField(booking, "status", 7) ??
    getBookingField(booking, "status", 6),
});

export default function Appointments({ bookings, updateStatus }) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [filterStatus, setFilterStatus] = useState("all");

  // 🔍 FILTER + SORT
  const filteredBookings = useMemo(() => {
    let data = bookings.map(normalizeBooking);
    const query = search.toLowerCase();

    // search
    data = data.filter((b) => {
      const nameMatch = b.name?.toLowerCase().includes(query);
      const phoneMatch =
        typeof b.phone === "string" && b.phone.includes(search);
      return nameMatch || phoneMatch;
    });

    // filter by status
    if (filterStatus !== "all") {
      data = data.filter((b) => b.status === filterStatus);
    }

    // sorting
    if (sortBy === "date") {
      data.sort((a, b) => new Date(a.date) - new Date(b.date));
    }

    if (sortBy === "status") {
      data.sort((a, b) => a.status.localeCompare(b.status));
    }

    return data;
  }, [bookings, search, sortBy, filterStatus]);

  return (
    <div className="space-y-10">
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between gap-6">
        <div>
          <h2 className="text-4xl font-serif">Appointments</h2>
          <p className="text-gray-500 text-sm">
            Manage all sessions in one place
          </p>
        </div>

        {/* CONTROLS */}
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="Search name or phone..."
            className="px-4 py-2 rounded-full bg-[#f6f3f4] text-sm outline-none"
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="px-4 py-2 rounded-full bg-[#f6f3f4] text-sm"
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="date">Sort by Date</option>
            <option value="status">Sort by Status</option>
          </select>

          <select
            className="px-4 py-2 rounded-full bg-[#f6f3f4] text-sm"
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="In Session">In Session</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* LIST */}
      <div className="bg-white rounded-[2rem] shadow-[0_20px_40px_rgba(90,63,73,0.06)] overflow-hidden">
        {filteredBookings.length === 0 ? (
          <div className="p-8 text-gray-400">No appointments found.</div>
        ) : (
          filteredBookings.map((b, i) => (
            <motion.div
              key={b.id || i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (i || 0) * 0.05 }}
              className="px-8 py-6 flex flex-col lg:flex-row justify-between gap-6 hover:bg-[#fcf8f9] transition"
            >
              {/* LEFT */}
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-[#fde7f3] text-[#b30069] flex items-center justify-center font-bold">
                  {b.name?.[0]}
                </div>

                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-gray-400 mb-1">
                    {b.date} • {b.time}
                  </p>

                  <h3 className="text-lg font-bold">{b.name}</h3>

                  <p className="text-sm text-gray-500">{b.service}</p>

                  <p className="text-xs text-gray-400">{b.phone}</p>
                </div>
              </div>

              {/* RIGHT */}
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`text-[10px] px-4 py-1 rounded-full font-bold uppercase tracking-widest ${getStatusStyle(
                    b.status,
                  )}`}
                >
                  {b.status}
                </span>

                <button
                  onClick={() => updateStatus(b, "Confirmed")}
                  className="btn-primary"
                >
                  Confirm
                </button>

                <button
                  onClick={() => updateStatus(b, "In Session")}
                  className="btn-secondary"
                >
                  Start
                </button>

                <button
                  onClick={() => updateStatus(b, "Cancelled")}
                  className="btn-danger"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
