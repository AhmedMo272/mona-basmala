export function Activity({ text }) {
  return (
    <div className="text-sm">
      <p className="text-gray-400 text-[10px] uppercase">10 mins ago</p>
      <p>{text}</p>
    </div>
  );
}
