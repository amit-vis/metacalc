"use client";
import { useEffect, useState, useCallback } from "react";
import { getPaymentLog } from "@/lib/api/lead"; // 👈 same helper jo admin page use karta hai
import { StatusBadge } from "./component/statusbadge";
import { Tag } from "./component/tag";
import { WalletIcon } from "@/components/dashboard/Icons";
import { SkeletonRows } from "./component/skeleton";
import { SummaryCard } from "./component/summaryCard";
import { BackButton } from "../../component/backbutton";
import { HeaderDefault } from "../../component/headers";
import { getUser } from "@/lib/auth/store";
import { ReceiptButton } from "./component/receitbtn";

export default function RechargeLogs() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [counts, setCounts] = useState({ all: 0, PENDING: 0, SUCCESS: 0, FAILED: 0 });
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1 });
  const [page, setPage] = useState(1);
  const limit = 10;
  const user: any = getUser()

  const fetchLogs = useCallback(async () => {
    try {
      setLoading(true);
      // backend non-admin ke liye userId khud force karta hai, to yahan params dena zaroori nahi
      const res = await getPaymentLog({ page, limit, sortBy: "latest" });

      // helper axios response return karta hai -> res.data = { success, result }
      const result = res?.data?.result; // { data, total, page, totalPages, counts }

      setLogs(Array.isArray(result?.data) ? result.data : []);
      setCounts(result?.counts ?? { all: 0, PENDING: 0, SUCCESS: 0, FAILED: 0 });
      setMeta({
        total: result?.total ?? 0,
        page: result?.page ?? 1,
        totalPages: result?.totalPages ?? 1,
      });
    } catch (e) {
      console.error("Error fetching recharge logs:", e);
      setLogs([]);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  // ---- totals ----
  // NOTE: amount schema me String hai + ye sum sirf IS page ka hai (grand total nahi).
  const pageAmount = logs.reduce((sum, r) => sum + (Number(r?.amount) || 0), 0);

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
       <HeaderDefault USER_NAME={user?.userName ?? ""} />
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Heading */}
           <BackButton /> 
          <div>
            <h1 className="text-3xl font-bold text-slate-100">Recharge Logs</h1>
            <p className="text-slate-400 mt-2">
              All your payments and lead-unlock transactions in one place.
            </p>
          </div>

          {/* Summary cards (counts = saare pages ke accurate totals) */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <SummaryCard label="Total Transactions" value={String(counts.all)} />
            <SummaryCard label="Successful" value={String(counts.SUCCESS)} accent="emerald" />
            <SummaryCard label="Pending" value={String(counts.PENDING)} accent="orange" />
            <SummaryCard
              label="Amount (this page)"
              value={`₹${pageAmount.toLocaleString("en-IN")}`}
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
                    <th className="px-5 py-4 font-medium text-right">Receipt</th>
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
                        <td className="px-5 py-4 text-right">
  {r?.PaymentStatus === "SUCCESS" ? (
    <ReceiptButton rechargeId={r.id} />
  ) : (
    <span className="text-slate-600 text-xs">—</span>
  )}
</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {!loading && logs.length > 0 && (
              <div className="flex items-center justify-between px-5 py-4 border-t border-slate-800">
                <p className="text-xs text-slate-500">
                  {meta.total} total · Page {meta.page} of {meta.totalPages}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-800 text-slate-300 hover:bg-slate-800/50 transition disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    Prev
                  </button>
                  <button
                    onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
                    disabled={page >= meta.totalPages}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-800 text-slate-300 hover:bg-slate-800/50 transition disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
