// payment status ke colors
const PAYMENT_STATUS_STYLES: Record<string, string> = {
  SUCCESS: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  FAILED: "bg-red-500/10 text-red-400 border-red-500/20",
  PENDING: "bg-orange-500/10 text-orange-400 border-orange-500/20",
};

export function PaymentStatusPill({ status }: { status?: string }) {
  if (!status) return <span className="text-slate-600">—</span>;
  const cls =
    PAYMENT_STATUS_STYLES[status] ??
    "bg-slate-500/10 text-slate-400 border-slate-500/20";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${cls}`}
    >
      {status}
    </span>
  );
}