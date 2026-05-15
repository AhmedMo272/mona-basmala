export default function StatCard({ title, value, sub }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-[0_20px_40px_rgba(90,63,73,0.06)]">
      <p className="text-xs uppercase text-gray-500 tracking-widest">{title}</p>
      <h2 className="text-4xl font-bold mt-4">{value}</h2>
      <p className="text-green-600 text-xs mt-2">{sub}</p>
    </div>
  );
}
