const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard" },
  { id: "appointments", label: "Appointments", icon: "calendar_month" },
  { id: "clients", label: "Clients", icon: "group" },
  { id: "inventory", label: "Inventory", icon: "inventory_2" },
  { id: "settings", label: "Settings", icon: "settings" },
];

export default function Sidebar({ active, setActive }) {
  return (
    <aside className="w-72 min-h-screen bg-white border-r border-slate-200 px-6 py-8">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.35em] text-pink-600 font-semibold">
          Mona&Basmala
        </p>
        <p className="mt-2 text-xs text-slate-500 uppercase tracking-[0.25em]">
          Management Suite
        </p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item.id)}
            className={`w-full flex items-center gap-3 rounded-full px-5 py-3 text-sm font-medium transition-all duration-200 text-left ${
              active === item.id
                ? "bg-[#fde7f3] text-[#b30069] shadow-sm hover:bg-[#fde7f3]"
                : "bg-white text-slate-500 hover:bg-[#fcf8f9] shadow-[0_1px_3px_rgba(0,0,0,0.1)]"
            }`}
          >
            <span className="material-symbols-outlined text-base">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-8 border-t border-slate-200">
        <button className="w-full rounded-full bg-gradient-to-r from-[#b30069] to-[#e00085] px-5 py-3 text-white font-semibold shadow-[0_12px_24px_rgba(179,0,105,0.15)] transition hover:opacity-95">
          New Booking
        </button>
      </div>
    </aside>
  );
}
