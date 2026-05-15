import { useMemo } from "react";
import StatCard from "./StatCard";
import { StatusChip } from "./StatusChip";
import { Activity } from "./Activity";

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

export default function Dashboard({ bookings }) {
  const normalizedBookings = useMemo(
    () => bookings.map(normalizeBooking),
    [bookings],
  );

  const totalClients = useMemo(
    () => new Set(normalizedBookings.map((b) => b.name).filter(Boolean)).size,
    [normalizedBookings],
  );

  return (
    <div className="space-y-10">
      {/* HEADER */}
      <div className="flex justify-between items-end">
        <div>
          <p className="text-[12px] tracking-[0.2em] uppercase text-pink-600">
            Morning, Mona
          </p>
          <h1 className="text-5xl font-serif text-[#1b1b1c]">Daily Overview</h1>
        </div>

        <div className="bg-[#f6f3f4] px-4 py-2 rounded-full text-xs">
          📅 October 24, 2024
        </div>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6">
        <StatCard
          title="Today's Appointments"
          value={normalizedBookings.length}
          sub="+15% from yesterday"
        />

        <StatCard
          title="Total Clients"
          value={totalClients}
          sub="+24 new this week"
        />

        {/* REVENUE CARD */}
        <div className="p-8 rounded-2xl text-white bg-gradient-to-br from-[#b30069] to-[#e00085] shadow-[0_20px_40px_rgba(179,0,105,0.15)]">
          <p className="text-xs uppercase tracking-widest opacity-80">
            Today's Revenue
          </p>
          <h2 className="text-4xl font-bold mt-4 text-white tracking-widest opacity-90">
            $2,450
          </h2>
        </div>
      </div>

      {/* APPOINTMENTS */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between">
            <h2 className="text-2xl font-serif">Upcoming Appointments</h2>
            <button className="text-xs text-white uppercase tracking-widest">
              View Calendar
            </button>
          </div>

          <div className="bg-white rounded-3xl p-6 space-y-4 shadow-[0_20px_40px_rgba(90,63,73,0.06)]">
            {normalizedBookings.slice(0, 3).map((b, i) => (
              <div key={i} className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center font-bold text-pink-600">
                    {b.name?.[0] || "?"}
                  </div>

                  <div>
                    <h4 className="font-bold">{b.name || "Unknown"}</h4>
                    <p className="text-xs text-gray-500">
                      {b.service || "No service"}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm font-bold">{b.time || "No time"}</p>
                  <StatusChip status={b.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ACTIVITY */}
        <div className="bg-[#f6f3f4] p-6 rounded-3xl space-y-6">
          <h3 className="text-xl font-serif">Recent Activity</h3>

          <Activity text="New Booking - Sarah Miller" />
          <Activity text="Payment received $150" />
          <Activity text="Inventory low stock" />
        </div>
      </div>
    </div>
  );
}
