export function StatusChip({ status }) {
  const styles = {
    Confirmed: "bg-green-100 text-green-700",
    Pending: "bg-gray-200 text-gray-600",
    "In Session": "bg-pink-100 text-pink-700",
  };

  return (
    <span
      className={`text-[10px] px-3 py-1 rounded-full font-bold ${
        styles[status] || "bg-gray-100"
      }`}
    >
      {status}
    </span>
  );
}
