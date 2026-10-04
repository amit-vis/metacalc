"use client";
import { useEffect, useState } from "react";
import { getRechargeLogs } from "@/lib/api/recharge"; // 👈 apne actual API path/naam se badal lena

export default function RechargeLogs() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const res = await getRechargeLogs();
      // response shape flexible — jo bhi tera API deta ho usme se array nikaal lo
      const data = res?.data ?? res?.recharges ?? res ?? [];
      setLogs(Array.isArray(data) ? data : []);
    } catch (e) {
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  // ---- totals ----
  const totalAmount = logs.reduce((sum, r) => sum + (Number(r?.amount) || 0), 0);
  const successCount = logs.filter((r) =>
    ["SUCCESS", "COMPLETED", "PAID"].includes(String(r?.PaymentStatus).toUpperCase())
  ).length;

  function formatDate(dateString: string) {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    });
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Heading */}
          <div>
            <h1 className="text-3xl font-bold text-slate-100">Recharge Logs</h1>
            <p className="text-slate-400 mt-2">
              All your payments and lead-unlock transactions in one place.
            </p>
          </div>

          {/* Summary cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <SummaryCard label="Total Transactions" value={String(logs.length)} />
            <SummaryCard label="Successful" value={String(successCount)} accent="emerald" />
            <SummaryCard
              label="Total Amount"
              value={`₹${totalAmount.toLocaleString("en-IN")}`}
              accent="orange"
            />
          </div>

          {/* Table card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-400 border-b border-slate-800">
                    <th className="px-5 py-4 font-medium">Date</th>
                    <th className="px-5 py-4 font-medium">Amount</th>
                    <th className="px-5 py-4 font-medium">Type</th>
                    <th className="px-5 py-4 font-medium">Mode</th>
                    <th className="px-5 py-4 font-medium">Medium</th>
                    <th className="px-5 py-4 font-medium">Lead</th>
                    <th className="px-5 py-4 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <SkeletonRows />
                  ) : logs.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-5 py-16 text-center text-slate-500">
                        <WalletIcon />
                        <p className="mt-3">No recharge logs yet.</p>
                      </td>
                    </tr>
                  ) : (
                    logs.map((r) => (
                      <tr
                        key={r?.id}
                        className="border-b border-slate-800/60 last:border-0 hover:bg-slate-800/30 transition-colors"
                      >
                        <td className="px-5 py-4 text-slate-300 whitespace-nowrap">
                          {formatDate(r?.createdAt)}
                        </td>
                        <td className="px-5 py-4 font-semibold text-slate-100 whitespace-nowrap">
                          ₹{Number(r?.amount || 0).toLocaleString("en-IN")}
                        </td>
                        <td className="px-5 py-4">
                          <Tag>{r?.paymentType ?? "-"}</Tag>
                        </td>
                        <td className="px-5 py-4">
                          <Tag>{r?.paymentMode ?? "-"}</Tag>
                        </td>
                        <td className="px-5 py-4">
                          <Tag>{r?.paymentMedium ?? "-"}</Tag>
                        </td>
                        <td className="px-5 py-4 text-slate-300 whitespace-nowrap max-w-[180px] truncate">
                          {r?.leadLog?.lead?.name ??
                            r?.leadLog?.requirement ??
                            (r?.leadLogId ? "Lead unlock" : "—")}
                        </td>
                        <td className="px-5 py-4 text-right">
                          <StatusBadge status={r?.PaymentStatus} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/* ---------- Small components ---------- */

function SummaryCard({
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

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
      {children}
    </span>
  );
}

function StatusBadge({ status }: { status?: string }) {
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

function SkeletonRows() {
  return (
    <>
      {Array.from({ length: 5 }).map((_, i) => (
        <tr key={i} className="border-b border-slate-800/60">
          {Array.from({ length: 7 }).map((__, j) => (
            <td key={j} className="px-5 py-4">
              <div className="h-4 rounded bg-slate-800 animate-pulse" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

function WalletIcon() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mx-auto text-slate-700"
    >
      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
    </svg>
  );
}