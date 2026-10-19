// app/admin/dashboard/payment-log/page.tsx
"use client";

import { useEffect, useState, useCallback } from "react";
import AdminNavbar from "../component/Adminnavbar";
import { CloseIcon, SearchIcon } from "@/components/dashboard/Icons";
import { Th } from "../component/childhelpercomponent/childhelper";
import { getPaymentLog, updatePaymentStatus } from "@/lib/api/lead";

type PaymentStatus = "PENDING" | "SUCCESS" | "FAILED";
type PaymentType = "RECHARGE" | "REFUND" | "FREE" | "ACTIVATION_CHARGE";
type CreditType =
  | "USER_RECHARGE"
  | "ADMIN_RECHARGE"
  | "FREE_CREDIT"
  | "USAGE"
  | "EXPIRED"
  | "REFUND";
type PaymentMedium = "UPI" | "CREDIT_CARD" | "DEBIT_CARD" | "SYSTEM";

export type PaymentLog = {
  id: string;
  paymentType: PaymentType;
  PaymentStatus: PaymentStatus;
  paymentMode: CreditType;
  paymentMedium: PaymentMedium;
  amount: string;
  leadLogId: string | null; // = assignment id
  createdAt: string;
  updatedAt: string;
  utr?: string | null;
  // recharge → assignment → leadLog(requirement) → lead
  leadLog?: {
    id: string; // assignment id
    user?: { id: string; userName?: string | null } | null; // seller
    leadLog?: {
      id: string; // LeadLogs (requirement) id
      lead: {
        name: string;
        phoneNumber: string;
        emailId?: string | null;
      };
    } | null;
  } | null;
};

const STATUS_STYLES: Record<PaymentStatus, string> = {
  PENDING: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  SUCCESS: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  FAILED: "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

function StatusPill({ status }: { status: PaymentStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[13px] font-medium ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}

function label(v?: string) {
  if (!v) return "—";
  return v
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function ActionCell({
  log, onMark, isLoading,
}: {
  log: PaymentLog;
  onMark: (id: string, status: PaymentStatus, utr?: string, payerVpa?: string) => void;  // ← payerVpa add
  isLoading: boolean;
}) {
  const [confirm, setConfirm] = useState<PaymentStatus | null>(null);
  const [utr, setUtr] = useState("");
   const [payerVpa, setPayerVpa] = useState("");

  if (log.PaymentStatus !== "PENDING") {
    return <span className="text-[12px] text-slate-400">No action</span>;
  }

  // SUCCESS → UTR zaroori
  // SUCCESS → UTR zaroori, payerVpa optional
  const vpaValid = !payerVpa.trim() || /^[\w.\-]+@[\w\-]+$/.test(payerVpa.trim());
// disabled={isLoading || !utr.trim() || !vpaValid}
  if (confirm === "SUCCESS") {
    return (
      <div className="flex items-center gap-1.5">
        <input
          value={utr}
          onChange={(e) => setUtr(e.target.value)}
          placeholder="Enter UTR"
          className="h-7 w-28 rounded-md border border-slate-700 bg-slate-900/40 px-2 text-[13px] text-slate-100 outline-none focus:border-emerald-500/40"
        />
        <input
          value={payerVpa}
          onChange={(e) => setPayerVpa(e.target.value)}
          placeholder="Payer UPI (optional)"
          className="h-7 w-32 rounded-md border border-slate-700 bg-slate-900/40 px-2 text-[13px] text-slate-100 outline-none focus:border-emerald-500/40"
        />
        <button
          disabled={isLoading || !utr.trim() || !vpaValid}
          onClick={() => onMark(log.id, "SUCCESS", utr.trim(), payerVpa.trim() || undefined)}
          className="text-[13px] font-medium px-2 py-1 rounded-md bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-40 transition"
        >
          {isLoading ? "…" : "Verify"}
        </button>
        <button
          disabled={isLoading}
          onClick={() => { setConfirm(null); setUtr(""); setPayerVpa(""); }}  // ← reset bhi
          className="text-[13px] font-medium px-2 py-1 rounded-md border border-slate-700 text-slate-300 hover:bg-slate-800 disabled:opacity-40 transition"
        >
          Cancel
        </button>
      </div>
    );
  }

  // FAILED → simple confirm
  if (confirm === "FAILED") {
    return (
      <div className="flex items-center gap-1.5">
        <span className="text-[13px] text-slate-400">Mark FAILED?</span>
        <button disabled={isLoading} onClick={() => onMark(log.id, "FAILED")}
          className="text-[13px] font-medium px-2 py-1 rounded-md bg-slate-100 text-slate-900 hover:bg-white disabled:opacity-40 transition">
          {isLoading ? "…" : "Yes"}
        </button>
        <button disabled={isLoading} onClick={() => setConfirm(null)}
          className="text-[13px] font-medium px-2 py-1 rounded-md border border-slate-700 text-slate-300 hover:bg-slate-800 disabled:opacity-40 transition">
          No
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5">
      <button onClick={() => setConfirm("SUCCESS")}
        className="text-[13px] font-medium px-2.5 py-1 rounded-md border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 transition">
        Success
      </button>
      <button onClick={() => setConfirm("FAILED")}
        className="text-[13px] font-medium px-2.5 py-1 rounded-md border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 transition">
        Failed
      </button>
    </div>
  );
}

export default function PaymentLogPage() {
  const [logs, setLogs] = useState<PaymentLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [rowLoadingId, setRowLoadingId] = useState<string | null>(null);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1 });

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState<"all" | PaymentStatus>("all");
  const [sortBy, setSortBy] = useState<"latest" | "oldest">("latest");
  const [page, setPage] = useState(1);
  const limit = 10;

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [search]);

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, any> = { page, limit, sortBy };
      if (debouncedSearch.trim()) params.search = debouncedSearch.trim();
      if (status !== "all") params.paymentStatus = status;

      const res = await getPaymentLog(params);
      const result = res?.data?.result;
      console.log("here is the result", result);

      setLogs(Array.isArray(result?.data) ? result.data : []);
      setMeta({
        total: result?.total ?? 0,
        page: result?.page ?? 1,
        totalPages: result?.totalPages ?? 1,
      });
    } catch (e) {
      console.error("Error fetching payment logs:", e);
      setLogs([]);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, status, sortBy, page]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

const handleMark = async (
  id: string,
  newStatus: PaymentStatus,
  utr?: string,
  payerVpa?: string            // ← naya
) => {
  setRowLoadingId(id);
  try {
    const res: any = await updatePaymentStatus(id, newStatus, utr!, payerVpa);  // ← pass
    const paidAfterClose = res?.data?.updatedRecharge?.paidAfterClose;

    setLogs((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, PaymentStatus: newStatus, utr: utr ?? l.utr } : l
      )
    );

    if (paidAfterClose) {
      alert("⚠️ Ye lead already CLOSED thi — payment unlock nahi hua. Refund/credit due hai.");
    }
  } catch (e: any) {
    alert(e?.response?.data?.message ?? "Payment update failed");
  } finally {
    setRowLoadingId(null);
  }
};

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100">
      <AdminNavbar active="payments" />

      <main className="flex-1 overflow-auto p-4 sm:p-6">
        <h1 className="text-[15px] font-bold text-slate-100 mb-4">Payment Logs</h1>

        {/* Filters */}
        <div className="mb-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <SearchIcon />
            </span>
            <input
              type="text"
              placeholder="Search by lead name or phone number…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-10 bg-slate-900/40 border border-slate-800 rounded-lg pl-9 pr-9 text-[13px] text-slate-100 placeholder:text-slate-400 outline-none focus:border-orange-500/40 transition"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
              >
                <CloseIcon />
              </button>
            )}
          </div>

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as "all" | PaymentStatus);
              setPage(1);
            }}
            className="h-10 bg-slate-900/40 border border-slate-800 rounded-lg px-3 text-[13px] text-slate-100 outline-none focus:border-orange-500/40 cursor-pointer"
          >
            <option value="all">All status</option>
            <option value="PENDING">Pending</option>
            <option value="SUCCESS">Success</option>
            <option value="FAILED">Failed</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value as "latest" | "oldest");
              setPage(1);
            }}
            className="h-10 bg-slate-900/40 border border-slate-800 rounded-lg px-3 text-[13px] text-slate-100 outline-none focus:border-orange-500/40 cursor-pointer"
          >
            <option value="latest">Latest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>

        {/* Table */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-[13px] whitespace-nowrap">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800 text-left">
                  <Th>Lead</Th>
                  <Th>Phone</Th>
                  <Th>Seller</Th>
                  <Th>Amount</Th>
                  <Th>Type</Th>
                  <Th>Mode</Th>
                  <Th>Medium</Th>
                  <Th>Status</Th>
                  <Th>Date</Th>
                  <Th>Action</Th>
                  <Th>UTR</Th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={10} className="px-4 py-10 text-center text-slate-400">
                      Loading payment logs…
                    </td>
                  </tr>
                ) : logs.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="px-4 py-10 text-center text-slate-400">
                      No payment logs found.
                    </td>
                  </tr>
                ) : (
                  logs.map((log) => (
                    <tr
                      key={log.id}
                      className="border-b border-slate-800/60 last:border-0 hover:bg-slate-800/30 transition"
                    >
                      <td className="px-4 py-3 font-medium text-slate-100">
                        {log.leadLog?.leadLog?.lead?.name ?? "—"}
                      </td>
                      <td className="px-4 py-3 text-slate-300">
                        {log.leadLog?.leadLog?.lead?.phoneNumber ?? "—"}
                      </td>
                      <td className="px-4 py-3 text-slate-300">
                        {log.leadLog?.user?.userName ?? "—"}
                      </td>
                      <td className="px-4 py-3 text-slate-100 font-medium">₹{log.amount}</td>
                      <td className="px-4 py-3 text-slate-300">{label(log.paymentType)}</td>
                      <td className="px-4 py-3 text-slate-300">{label(log.paymentMode)}</td>
                      <td className="px-4 py-3 text-slate-300">{label(log.paymentMedium)}</td>
                      <td className="px-4 py-3">
                        <StatusPill status={log.PaymentStatus} />
                      </td>
                      <td className="px-4 py-3 text-slate-400">{fmtDate(log.createdAt)}</td>
                      <td className="px-4 py-3">
                        <ActionCell
                          log={log}
                          onMark={handleMark}
                          isLoading={rowLoadingId === log.id}
                        />
                      </td>
                      <td className="px-4 py-3 text-slate-400 font-mono text-[13px]">{log.utr ?? "—"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="mt-3 flex items-center justify-between">
          <p className="text-[12px] text-slate-400">
            {meta.total} total · Page {meta.page} of {meta.totalPages}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1 || loading}
              className="text-[12px] font-medium px-3 py-1.5 rounded-lg border border-slate-800 text-slate-300 hover:bg-slate-800/50 transition disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Prev
            </button>
            <button
              onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
              disabled={page >= meta.totalPages || loading}
              className="text-[12px] font-medium px-3 py-1.5 rounded-lg border border-slate-800 text-slate-300 hover:bg-slate-800/50 transition disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}