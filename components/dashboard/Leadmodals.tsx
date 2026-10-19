"use client";
import dynamic from "next/dynamic";
import Modal from "./Modal";
import { WhatsAppIcon } from "./Icons";
import { Lead, UNLOCK_AMOUNT, UPI_ID } from "./types";

const QRCodeSVG = dynamic(
  () => import("qrcode.react").then((m) => m.QRCodeSVG),
  { ssr: false }
);
// ❌ useState aur updateLeadStatus ka import hata diya — ab use nahi ho raha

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
  },
  {
    value: "CLOSE",
    label: "Closed",
    desc: "This lead is closed — another seller completed the deal, so it's no longer available.",
    tone: "slate",
  },
] as const;

const toneMap: Record<string, string> = {
  amber: "bg-amber-500/10 border-amber-500/20 text-amber-300",
  emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-300",
  red: "bg-red-500/10 border-red-500/20 text-red-300",
  slate: "bg-slate-500/10 border-slate-500/20 text-slate-300",
};

export function LeadDetailModal({
  lead,
  onClose,
}: {
  lead: Lead;
  onClose: () => void;
  // ❌ fetchLeads prop hata diya — ab update nahi ho raha to refetch ki zaroorat nahi
}) {
  const current = DEAL_STATUS_OPTIONS.find((o) => o.value === lead?.status);

  return (
    <Modal title="Lead details" onClose={onClose}>
      <div className="space-y-3">
        <DetailRow label="Name" value={lead.name} />
        <DetailRow label="Phone" value={lead.phoneNumber} />
        <DetailRow label="Requirement" value={lead.requirement} />
        <DetailRow label="Pincode" value={lead.pinCode} />
        <DetailRow label="City" value={lead.city} />
        <DetailRow label="State" value={lead.state} />
        <DetailRow label="Details" value={lead.note ?? "—"} />
      </div>

      {/* Deal status — sirf dikhane ke liye (read-only) */}
      <div className="mt-5">
        <label className="block text-[12px] font-medium text-slate-400 mb-1.5">
          Deal status
        </label>
        <div
          className={`rounded-lg border px-3 py-2 text-[12px] ${
            toneMap[current?.tone ?? "slate"]
          }`}
        >
          <span className="font-semibold">{current?.label ?? "No status yet"}</span>
          {current?.desc && <> — {current.desc}</>}
        </div>
      </div>

      <button
        onClick={onClose}
        className="mt-5 w-full py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-[14px] font-bold"
      >
        Done
      </button>
    </Modal>
  );
}

/* ─── Free-unlock success (3 free quota ke andar) ─── */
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
              You have <strong className="text-orange-400">{left}</strong> free{" "}
              {left === 1 ? "unlock" : "unlocks"} left.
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

/* ─── Payment (free quota khatam hone ke baad) ─── */
export function PaymentModal({
  lead,
  onConfirm,
  onClose,
}: {
  lead: Lead;
  onConfirm: (lead: Lead) => void;
  onClose: () => void;
}) {
    const upiString = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(
  "Metacalc"
)}&am=${UNLOCK_AMOUNT}&cu=INR&tn=${encodeURIComponent(`Unlock lead ${lead.id}`)}`;
  return (
    <Modal title="Unlock this lead" onClose={onClose}>
      <p className="text-slate-400 text-[13px] mb-4">
        Scan the QR to pay <strong className="text-slate-100">₹{UNLOCK_AMOUNT}</strong>, then send us the
        confirmation on WhatsApp. We'll verify and unlock it for you.
      </p>

      <div className="flex flex-col items-center">
        <div className="h-44 w-44 rounded-lg bg-white p-2">
            <QRCodeSVG
    value={upiString}
    size={160}
    level="M"
    className="h-full w-full"
  />
        </div>
        <p className="mt-3 text-[13px] text-slate-300">
          UPI: <span className="font-mono text-slate-100">{UPI_ID}</span>
        </p>
        <p className="text-[22px] font-extrabold text-slate-100 mt-1">₹{UNLOCK_AMOUNT}</p>
      </div>
      <div className="mt-4 rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2.5">
        <p className="text-[11px] leading-relaxed text-slate-400">
          By paying, you unlock this lead&apos;s full details. Unlock fees are{" "}
          <span className="font-semibold text-slate-300">non-refundable</span> once unlocked, except
          in the limited cases in our{" "}
          <a
            href="/refund-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-orange-300 underline-offset-2 hover:underline"
          >
            Return &amp; Refund Policy
          </a>
          .
        </p>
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

/* ─── Payment confirmation sent ─── */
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