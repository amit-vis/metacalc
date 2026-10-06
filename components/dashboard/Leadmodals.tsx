// components/dashboard/LeadModals.tsx
"use client";

import Modal from "./Modal";
import { WhatsAppIcon, QrPlaceholder } from "./Icons";
import { Lead, UNLOCK_AMOUNT, UPI_ID } from "./types";

/* ─── Lead detail (shown after a lead is unlocked) ─── */
import { useState } from "react"; // ⚠️ agar already import nahi hai to add kar lena
import { updateLeadStatus } from "@/lib/api/lead";

// deal status options + seller ko dikhne wali description
const DEAL_STATUS_OPTIONS = [
    {
    value: "PENDING",
    label: "Pending",
    desc: "Still in progress — you haven't closed the deal with this buyer yet.",
    tone: "amber",
  },

  {
    value: "SUCCESS",
    label: "Success",
    desc: "The buyer made a purchase through you. Deal closed successfully! 🎉",
    tone: "emerald",
  },
  {
    value: "UNSUCCESS",
    label: "Unsuccess",
     desc: "The buyer declined — the deal didn't go through.",
    tone: "red",
  }

] as const;

type DealStatusValue = (typeof DEAL_STATUS_OPTIONS)[number]["value"];

// pura string hona zaroori hai warna Tailwind purge kar deta hai
const toneMap: Record<string, string> = {
  amber: "bg-amber-500/10 border-amber-500/20 text-amber-300",
  emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-300",
  red: "bg-red-500/10 border-red-500/20 text-red-300",
  slate: "bg-slate-500/10 border-slate-500/20 text-slate-300",
};

export function LeadDetailModal({ lead, onClose, fetchLeads }: { lead: Lead; onClose: () => void; fetchLeads:()=>void }) {
  // agar backend se existing status aata hai to woh pre-fill ho jayega
  const [status, setStatus] = useState<DealStatusValue | "">(
    (lead?.raw.status as DealStatusValue) ?? ""
  );
  const [saving, setSaving] = useState(false);

  const selected = DEAL_STATUS_OPTIONS.find((o) => o.value === status);

  async function handleSave() {
    if (!status) return;
    setSaving(true);
    try {
      // TODO: apna deal-status update API yaha call karo, e.g.
      await updateLeadStatus({ id: lead.id, status: status });
      onClose();
      await fetchLeads();
    } catch (err) {
      console.error("Failed to update deal status:", err);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title="Lead details" onClose={onClose}>
      <div className="space-y-3">
        <DetailRow label="Name" value={lead.name} />
        <DetailRow label="Phone" value={lead.phoneNumber} />
        <DetailRow label="Requirement" value={lead.raw?.requirement} />
        <DetailRow label="Pincode" value={lead.raw.pinCode} />
        <DetailRow label="City" value={lead.raw.city} />
        <DetailRow label="State" value={lead.raw.state} />
        <DetailRow label="details" value={lead.raw.note} />
      </div>

      {/* ─── Deal status ─── */}
      <div className="mt-5">
        <label className="block text-[12px] font-medium text-slate-400 mb-1.5">
          Deal status
        </label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as DealStatusValue)}
          className="w-full h-10 bg-slate-900/40 border border-slate-800 rounded-lg px-3 text-[13px] text-slate-100 outline-none focus:border-orange-500/40 cursor-pointer"
        >
          <option value="" disabled>
            Select status…
          </option>
          {DEAL_STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        {/* select kiye hue status ka description */}
        {selected && (
          <div className={`mt-2 rounded-lg border px-3 py-2 text-[12px] ${toneMap[selected.tone]}`}>
            {selected.desc}
          </div>
        )}
      </div>

      <button
        onClick={status ? handleSave : onClose}
        disabled={saving}
        className="mt-5 w-full py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-[14px] font-bold disabled:opacity-50"
      >
        {saving ? "Saving…" : status ? "Save & Done" : "Done"}
      </button>
    </Modal>
  );
}

/* ─── Free-unlock success (within the 3 free quota) ─── */
export function FreeUnlockModal({
  left,
  onViewLead,
  onClose,
}: {
  left: number;
  onViewLead: () => void;
  onClose: () => void;
}) {
  return (
    <Modal onClose={onClose}>
      <div className="text-center py-2">
        <div className="text-4xl mb-3">✅</div>
        <h4 className="text-slate-100 font-bold text-[16px] mb-1">Lead unlocked!</h4>
        <p className="text-slate-400 text-[13px]">
          {left > 0 ? (
            <>
              You have <strong className="text-orange-400">{left}</strong> free {left === 1 ? "unlock" : "unlocks"} left.
            </>
          ) : (
            <>That was your last free unlock. Next leads unlock for ₹{UNLOCK_AMOUNT} each.</>
          )}
        </p>
        <button
          onClick={onViewLead}
          className="mt-5 w-full py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-[14px] font-bold"
        >
          View lead
        </button>
      </div>
    </Modal>
  );
}

/* ─── Payment (after free quota is used up) ─── */
export function PaymentModal({
  lead,
  onConfirm,
  onClose,
}: {
  lead: Lead;
  onConfirm: (lead: Lead) => void;
  onClose: () => void;
}) {
  return (
    <Modal title="Unlock this lead" onClose={onClose}>
      <p className="text-slate-400 text-[13px] mb-4">
        Scan the QR to pay <strong className="text-slate-100">₹{UNLOCK_AMOUNT}</strong>, then send us the confirmation on
        WhatsApp. We'll verify and unlock it for you.
      </p>

      <div className="flex flex-col items-center">
        {/* replace QrPlaceholder with <img src="/upi-qr.png" /> */}
        <div className="h-44 w-44 rounded-lg bg-white p-2">
          <QrPlaceholder />
        </div>
        <p className="mt-3 text-[13px] text-slate-300">
          UPI: <span className="font-mono text-slate-100">{UPI_ID}</span>
        </p>
        <p className="text-[22px] font-extrabold text-slate-100 mt-1">₹{UNLOCK_AMOUNT}</p>
      </div>

      <button
        onClick={() => onConfirm(lead)}
        className="mt-5 w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[14px] font-bold flex items-center justify-center gap-2"
      >
        <WhatsAppIcon /> Send payment confirmation
      </button>
      <p className="text-center text-slate-600 text-[11px] mt-2">
        Share the screenshot so we can verify your payment.
      </p>
    </Modal>
  );
}

/* ─── Payment confirmation sent (no count) ─── */
export function PaymentSentModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal onClose={onClose}>
      <div className="text-center py-2">
        <div className="text-4xl mb-3">🎉</div>
        <h4 className="text-slate-100 font-bold text-[16px] mb-1">Confirmation sent!</h4>
        <p className="text-slate-400 text-[13px]">
          Thanks! We've received your payment confirmation. Once verified, this lead will be unlocked for you shortly.
        </p>
        <button
          onClick={onClose}
          className="mt-5 w-full py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-[14px] font-bold"
        >
          Got it
        </button>
      </div>
    </Modal>
  );
}

/* ─── small helper ─── */
function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-slate-800/60 pb-2">
      <span className="text-slate-500 text-[12px]">{label}</span>
      <span className="text-slate-100 text-[13px] font-medium text-right">{value}</span>
    </div>
  );
}