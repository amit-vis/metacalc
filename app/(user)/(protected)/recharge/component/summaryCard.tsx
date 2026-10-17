export function SummaryCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "orange" | "emerald";
}) {
  const valueColor =
    accent === "orange"
      ? "text-orange-400"
      : accent === "emerald"
      ? "text-emerald-400"
      : "text-slate-100";
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)]">
      <p className="text-sm text-slate-400">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${valueColor}`}>{value}</p>
    </div>
  );
}