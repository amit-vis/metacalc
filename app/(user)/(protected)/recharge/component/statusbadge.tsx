export function StatusBadge({ status }: { status?: string }) {
  const s = String(status ?? "").toUpperCase();

  let cls = "bg-slate-500/10 text-slate-400 border-slate-500/20"; // default
  if (["SUCCESS", "COMPLETED", "PAID"].includes(s))
    cls = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
  else if (["PENDING", "PROCESSING", "INITIATED"].includes(s))
    cls = "bg-orange-500/10 text-orange-400 border-orange-500/20";
  else if (["FAILED", "CANCELLED", "DECLINED", "REFUNDED"].includes(s))
    cls = "bg-red-500/10 text-red-400 border-red-500/20";

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${cls}`}
    >
      {status ?? "-"}
    </span>
  );
}