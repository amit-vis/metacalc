// app/dashboard/page.tsx
"use client";

import { useEffect, useState, useCallback } from "react";
import {
  LeadDetailModal,
  FreeUnlockModal,
  PaymentModal,
  PaymentSentModal,
} from "@/components/dashboard/Leadmodals";
import { CloseIcon, LockIcon, SearchIcon, UnlockIcon } from "@/components/dashboard/Icons";
import { Lead, UNLOCK_AMOUNT, WHATSAPP_NUMBER } from "@/components/dashboard/types";
import { HeaderDefault } from "../../component/headers";
import { getUser } from "@/lib/auth/store";
import { createRechaged, getAllLeads } from "@/lib/api/lead";
import { toRow } from "../../component/toCompo";
import { Th } from "@/app/admin/(protected)/component/childhelpercomponent/childhelper";
import { Masked } from "../../component/masked";
import { PaymentStatusPill } from "../recharge/component/paymentstatus";

export default function DashboardPage() {
  // null = backend se value abhi aayi nahi (tab tak unlock rok ke rakho)
  const [freeLeadsLeft, setFreeLeadsLeft] = useState<number | null>(null);

  // modal state
  const [detailLead, setDetailLead] = useState<Lead | null>(null);
  const [freeModal, setFreeModal] = useState<{ lead: Lead; left: number } | null>(null);
  const [payLead, setPayLead] = useState<Lead | null>(null);
  const [paySent, setPaySent] = useState(false);

  const [user, setUser] = useState<any>(null);

  // data
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1 });

  // search + sort + page
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortBy, setSortBy] = useState<"latest" | "oldest">("latest");
  const [page, setPage] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const limit = 10;

  useEffect(() => {
    setUser(getUser());
  }, []);

  // debounce search
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [search]);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, any> = { page, limit, sortBy };
      if (debouncedSearch.trim()) params.search = debouncedSearch.trim();

      const res = await getAllLeads(params);
      const result = res?.result;

      if (result?.data) {
        setLeads(result.data.map(toRow));
        setMeta({
          total: result.total ?? 0,
          page: result.page ?? 1,
          totalPages: result.totalPages ?? 1,
        });
        setFreeLeadsLeft(result?.freeLeadsLeft ?? 0);
      }
    } catch (error) {
      console.error("Error fetching leads:", error);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, sortBy, page]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);
  // status CLOSE/SUCCESS = deal finalize ho chuki → unpaid user ko lock
  const FROZEN_STATUSES = ["CLOSE", "SUCCESS"];
  function isLeadFrozen(lead: Lead) {
    return FROZEN_STATUSES.includes((lead.status ?? "").toUpperCase());
  }

  function handleRowClick(lead: Lead) {
    if (lead.isPaid) {
      setDetailLead(lead);
      return;
    }
    // paid nahi hai + deal close/success → frozen, na unlock na payment
    if (isLeadFrozen(lead)) return;
    startUnlock(lead);
  }

  function startUnlock(lead: Lead) {
    if (freeLeadsLeft === null) return; // value aayi nahi, ruk ja
    if (freeLeadsLeft > 0) {
      setFreeModal({ lead, left: freeLeadsLeft - 1 });
    } else {
      setPayLead(lead);
    }
  }
async function shareOnWhatsApp(lead: Lead) {
  if (submitting) return; // double-click guard
  setSubmitting(true);

  try {
    await createRechaged({
      paymentType: "RECHARGE",
      paymentMode: "USER_RECHARGE",
      paymentMedium: "UPI",
      amount: String(UNLOCK_AMOUNT),
      leadLogId: lead.id,
      // UTR nahi bhej rahe — admin verify karte waqt bharega
    });

    // ✅ sirf success par hi yeh chalega
    setPayLead(null);
    setPaySent(true);
    fetchLeads();

    // WhatsApp khol do taaki user screenshot bhej sake
    const msg =
      `Hi, I've paid ₹${UNLOCK_AMOUNT} to unlock this lead.\n\n` +
      `Lead: ${lead.name}\nLead ID: ${lead.id}\n\n` +
      `Attaching my payment screenshot for verification. Please verify and unlock. Thanks!`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  } catch (e) {
    console.error("recharge create error:", e);
    // ❌ fail hua — modal khula rehne do, "sent" mat dikhao, user retry kar sake
  } finally {
    setSubmitting(false);
  }
}

  const showFreeBanner = freeLeadsLeft !== null && freeLeadsLeft > 0;

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100">
      <div className="flex-1 flex flex-col min-w-0">
        <HeaderDefault USER_NAME={user?.userName ?? ""} />

        <h1 className="text-[15px] ml-5 font-bold text-slate-100">Leads</h1>

        <main className="flex-1 overflow-auto p-4 sm:p-6">
          {showFreeBanner && (
            <div className="mb-4 flex items-center gap-2 rounded-lg bg-orange-500/10 border border-orange-500/20 px-3 py-2">
              <span className="text-orange-400">🎁</span>
              <p className="text-[13px] text-orange-200/90">
                You have <strong>{freeLeadsLeft}</strong> free{" "}
                {freeLeadsLeft === 1 ? "unlock" : "unlocks"} left. After that, each lead unlocks for ₹{UNLOCK_AMOUNT}.
              </p>
            </div>
          )}

          {/* Search + Sort */}
          <div className="mb-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <SearchIcon />
              </span>
              <input
                type="text"
                placeholder="Search by name, phone, email, city, state or pincode…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-10 bg-slate-900/40 border border-slate-800 rounded-lg pl-9 pr-9 text-[13px] text-slate-100 placeholder:text-slate-400 outline-none focus:border-orange-500/40 transition"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition"
                >
                  <CloseIcon />
                </button>
              )}
            </div>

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
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-800 text-left">
                    <Th>Name</Th>
                    <Th>Phone</Th>
                    <Th>Pincode</Th>
                    <Th>City</Th>
                    <Th>State</Th>
                    <Th>Payment Status</Th>
                    <Th className="text-right pr-4">Action</Th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-10 text-center text-slate-400">
                        Loading leads…
                      </td>
                    </tr>
                  ) : leads.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-10 text-center text-slate-400">
                        No leads found.
                      </td>
                    </tr>
                  ) : (
                    leads.map((lead) => {
                      const open = lead.isPaid === true;        // paid = unlocked
                      const frozen = !open && isLeadFrozen(lead); // unpaid + closed/success = locked out
                      const isFailed = lead?.recharge?.PaymentStatus === "FAILED";
                      return (
                        <tr
                          key={lead.id}
                          onClick={() => handleRowClick(lead)}
                          className={`border-b border-slate-800/60 last:border-0 transition ${frozen ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
                            } ${isFailed ? "bg-red-500/5 hover:bg-red-500/10" : "hover:bg-slate-800/30"}`}
                        >
                          <td className="px-4 py-3 font-medium text-slate-100">{lead?.name}</td>
                          <Masked open={open}>{lead.phoneNumber}</Masked>
                          <Masked open={open}>{lead.pinCode}</Masked>
                          <Masked open={open}>{lead.city}</Masked>
                          <Masked open={open}>{lead.state}</Masked>
                          <td className="px-4 py-3">
                            <PaymentStatusPill status={lead?.recharge?.PaymentStatus} />
                          </td>
                          <td className="px-4 py-3 text-right">
                            {open ? (
                              <span className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[12px] font-semibold bg-emerald-500/10 text-emerald-400">
                                <UnlockIcon /> View
                              </span>
                            ) : frozen ? (
                              <span className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[12px] font-semibold bg-slate-500/10 text-slate-400">
                                <LockIcon /> Closed
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[12px] font-semibold bg-orange-500/10 text-orange-400">
                                <LockIcon /> Unlock
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })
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

      {/* modals */}
      {detailLead && (
        <LeadDetailModal lead={detailLead} onClose={() => setDetailLead(null)} />
      )}

      {freeModal && (
        <FreeUnlockModal
          left={freeModal.left}
          onClose={() => setFreeModal(null)}
          onViewLead={async () => {
            const lead = freeModal.lead;
            await createRechaged({
              paymentType: "FREE",
              paymentMode: "FREE_CREDIT",
              paymentMedium: "SYSTEM",
              PaymentStatus: "SUCCESS", // 🔑 backend rechargeLogs isPaid=true karega
              amount: "0",
              leadLogId: lead.id, // assignment id
            });
            setFreeModal(null);
            setDetailLead(lead);
            fetchLeads();
          }}
        />
      )}

      {payLead && (
        <PaymentModal lead={payLead} onConfirm={shareOnWhatsApp} onClose={() => setPayLead(null)} />
      )}

      {paySent && <PaymentSentModal onClose={() => setPaySent(false)} />}
    </div>
  );
}