import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import Appointments from "./Appointments";

export default function Admin() {
  const [bookings, setBookings] = useState([]);
  const [activeSection, setActiveSection] = useState("dashboard");

  const API =
    "https://script.google.com/macros/s/AKfycbzNRbTRfQQKIvJETcaPekgGI1A_z7_V3PJst2CRZTHvLpCh4ruP6sWMyyKa8qiybAEGCQ/exec";
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setBookings(data || []);
    } catch {
      setBookings([]);
    }
  };

  const updateStatus = async (booking, status) => {
    await fetch(API, {
      method: "POST",
      body: JSON.stringify({
        action: "update",
        id: booking.id,
        status,
      }),
    });

    fetchData();
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar active={activeSection} setActive={setActiveSection} />

      <main className="flex-1 p-8">
        {activeSection === "dashboard" && <Dashboard bookings={bookings} />}

        {activeSection === "appointments" && (
          <Appointments
            bookings={bookings}
            updateStatus={updateStatus}
            refresh={fetchData}
          />
        )}
      </main>
    </div>
  );
}
