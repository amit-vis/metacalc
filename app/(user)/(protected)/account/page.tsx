// app/account/page.tsx  (ya jahan aapka settings/security route ho)
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getUser, setAccessToken, setUser } from "@/lib/auth/store";
import { HeaderDefault } from "../../component/headers";
// apne project ke hisaab se path theek kar lena:
import { deactivateUser, deleteUser, logout } from "@/lib/api/auth";
// agar deactivate/delete par subscription bhi rokni ho to:
// import { stopSubscription } from "@/lib/api/subscription";

// TODO: apne real support contacts daal dena
const SUPPORT_WHATSAPP = "9876543210";
const SUPPORT_EMAIL = "support@yourdomain.com";

// ─── Deactivation Reasons (apne platform ke hisaab se adjust kar sakte ho) ───
const DEACTIVATION_REASONS = [
  "Taking a break — will come back later",
  "Too expensive for my current needs",
  "Not finding it useful enough",
  "Switching to another platform",
  "Privacy or security concerns",
  "Too complicated to use",
  "Missing features I need",
  "Not enough relevant leads",
  "Lead quality is not satisfactory",
  "I only needed it temporarily",
  "Other",
];

export default function AccountSettingsPage() {
  const router = useRouter();
  const user: any = getUser();

  // modal state
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deactivateReason, setDeactivateReason] = useState("");
  const [otherReason, setOtherReason] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  // ─── Deactivate ───
  const handleDeactivate = async () => {
    if (!deactivateReason) return;
    const reason =
      deactivateReason === "Other" ? otherReason.trim() : deactivateReason;
    if (!reason) return;

    setActionLoading(true);
    try {
      const res = await deactivateUser(reason);
      if (res?.success) {
         await logout(); 
        window.location.href = "/signin";
        setAccessToken(null);
        setUser(null);
 
      }
    } catch (err) {
      console.error("Deactivation failed:", err);
    } finally {
      setActionLoading(false);
    }
  };

  // ─── Delete ───
  const handleDelete = async () => {
    if (deleteConfirmText !== "DELETE") return;
    setActionLoading(true);
    try {
      const res = await deleteUser(deleteConfirmText);
      if (res?.success) {
        // await stopSubscription(user?.id);
         await logout(); 
        window.location.href = "/signin";
        setAccessToken(null);
        setUser(null);
        
        return;
      }
    } catch (err) {
      console.error("Deletion failed:", err);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100">
      <div className="flex-1 flex flex-col min-w-0">
        {/* top bar */}
        <HeaderDefault USER_NAME={user?.userName ?? ""} />

        <h1 className="text-[15px] ml-5 font-bold text-slate-100">
          Account Settings
        </h1>

        <main className="flex-1 overflow-auto p-4 sm:p-6">
          <div className="max-w-2xl">
            {/* ─── Manage Your Account (Danger Zone) ─── */}
            <div className="rounded-xl border border-red-500/20 bg-slate-900/40 overflow-hidden">
              <div className="flex items-start gap-2 px-5 py-4 border-b border-slate-800">
                <span className="mt-0.5">
                  <DangerIcon />
                </span>
                <div>
                  <h2 className="text-[14px] font-semibold text-slate-100">
                    Manage Your Account
                  </h2>
                  <p className="text-[12px] text-slate-500 mt-0.5">
                    These actions affect your entire account. Please read
                    carefully before proceeding.
                  </p>
                </div>
              </div>

              <div className="p-4 space-y-3">
                {/* Deactivate */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-slate-800/40 border border-slate-800">
                  <div>
                    <p className="text-[13px] font-medium text-slate-100">
                      Deactivate Account
                    </p>
                    <p className="text-[12px] text-slate-500 mt-1 max-w-sm">
                      Temporarily pause your account. All activity stops but your
                      data is preserved. Contact support anytime to reactivate.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowDeactivateModal(true)}
                    className="shrink-0 text-[12px] font-semibold px-4 py-2 rounded-lg border border-amber-500/30 text-amber-400 hover:bg-amber-500/10 transition"
                  >
                    Deactivate
                  </button>
                </div>

                {/* Delete */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-slate-800/40 border border-red-500/15">
                  <div>
                    <p className="text-[13px] font-medium text-red-400">
                      Delete Account
                    </p>
                    <p className="text-[12px] text-slate-500 mt-1 max-w-sm">
                      Permanently delete your account and all data. You have 15
                      days to contact support to recover it — after that,
                      deletion is irreversible.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowDeleteModal(true)}
                    className="shrink-0 text-[12px] font-semibold px-4 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition"
                  >
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* ═══ Deactivate Confirmation Modal ═══ */}
      {showDeactivateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => !actionLoading && setShowDeactivateModal(false)}
          />
          <div className="relative bg-slate-900 border border-slate-800 rounded-xl p-6 w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <PauseIcon />
              </div>
              <h3 className="text-[15px] font-semibold text-slate-100">
                Deactivate Account
              </h3>
            </div>

            <p className="text-[13px] text-slate-400 leading-relaxed mb-2">
              Are you sure you want to deactivate your account? Here's what will
              happen:
            </p>
            <ul className="text-[13px] text-slate-400 space-y-1.5 mb-5 ml-1">
              <li className="flex items-start gap-2">
                <span className="text-amber-400 mt-0.5">•</span>
                All account activity will be paused immediately.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 mt-0.5">•</span>
                Your data and history will be safely preserved.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 mt-0.5">•</span>
                You can reactivate anytime by contacting support.
              </li>
            </ul>

            {/* Reason Dropdown */}
            <div className="mb-4">
              <label className="block text-[13px] text-slate-400 mb-2">
                Please tell us why you're leaving — it helps us improve:
              </label>
              <div className="relative">
                <select
                  value={deactivateReason}
                  onChange={(e) => {
                    setDeactivateReason(e.target.value);
                    if (e.target.value !== "Other") setOtherReason("");
                  }}
                  className="w-full h-11 bg-slate-950 border border-slate-800 rounded-lg px-3 text-[13px] text-slate-100 outline-none focus:border-amber-500/50 transition appearance-none cursor-pointer"
                >
                  <option value="" disabled>
                    Select a reason...
                  </option>
                  {DEACTIVATION_REASONS.map((reason) => (
                    <option key={reason} value={reason}>
                      {reason}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                  <ChevronDownIcon />
                </div>
              </div>
            </div>

            {/* Other Reason Text Input */}
            {deactivateReason === "Other" && (
              <div className="mb-4">
                <label className="block text-[13px] text-slate-400 mb-2">
                  Please specify your reason:
                </label>
                <input
                  type="text"
                  value={otherReason}
                  onChange={(e) => setOtherReason(e.target.value)}
                  placeholder="Tell us what went wrong..."
                  className="w-full h-11 bg-slate-950 border border-slate-800 rounded-lg px-3 text-[13px] text-slate-100 placeholder:text-slate-600 outline-none focus:border-amber-500/50 transition"
                />
              </div>
            )}

            <div className="flex items-center gap-3 justify-end">
              <button
                onClick={() => {
                  setShowDeactivateModal(false);
                  setDeactivateReason("");
                  setOtherReason("");
                }}
                disabled={actionLoading}
                className="text-[12px] font-medium text-slate-400 hover:text-slate-100 px-4 py-2 rounded-lg border border-slate-800 hover:bg-slate-800/50 transition disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDeactivate}
                disabled={
                  !deactivateReason ||
                  (deactivateReason === "Other" && !otherReason.trim()) ||
                  actionLoading
                }
                className="text-[12px] font-semibold px-4 py-2 rounded-lg bg-amber-500/15 text-amber-400 border border-amber-500/30 hover:bg-amber-500/25 transition disabled:opacity-30 disabled:cursor-not-allowed"
              >
                {actionLoading ? "Deactivating..." : "Yes, Deactivate"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═══ Delete Confirmation Modal ═══ */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => !actionLoading && setShowDeleteModal(false)}
          />
          <div className="relative bg-slate-900 border border-red-500/20 rounded-xl p-6 w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <TrashIcon />
              </div>
              <h3 className="text-[15px] font-semibold text-red-400">
                Delete Account
              </h3>
            </div>

            <p className="text-[13px] text-slate-400 leading-relaxed mb-2">
              This action will permanently delete your account. Please understand
              what this means:
            </p>
            <ul className="text-[13px] text-slate-400 space-y-1.5 mb-4 ml-1">
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">•</span>
                All your data, unlocked leads and history will be permanently
                removed.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">•</span>
                Your unused credits / balance will be forfeited.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">•</span>
                This cannot be undone once the recovery window closes.
              </li>
            </ul>

            <div className="p-3 rounded-lg bg-red-500/5 border border-red-500/15 mb-5">
              <p className="text-[12px] text-slate-400 leading-relaxed">
                <span className="font-semibold text-slate-100">
                  Recovery window:
                </span>{" "}
                You have{" "}
                <span className="text-red-400 font-semibold">15 days</span> from
                today to contact us via WhatsApp ({SUPPORT_WHATSAPP}) or email (
                {SUPPORT_EMAIL}) to recover your account. After 15 days, deletion
                is permanent and irreversible.
              </p>
            </div>

            <div className="mb-5">
              <label className="block text-[13px] text-slate-400 mb-2">
                Type{" "}
                <span className="font-mono font-semibold text-red-400">
                  DELETE
                </span>{" "}
                to confirm:
              </label>
              <input
                type="text"
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                placeholder="DELETE"
                className="w-full h-11 bg-slate-950 border border-slate-800 rounded-lg px-3 text-[13px] text-slate-100 placeholder:text-slate-700 outline-none focus:border-red-500/50 transition font-mono tracking-widest"
              />
            </div>

            <div className="flex items-center gap-3 justify-end">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteConfirmText("");
                }}
                disabled={actionLoading}
                className="text-[12px] font-medium text-slate-400 hover:text-slate-100 px-4 py-2 rounded-lg border border-slate-800 hover:bg-slate-800/50 transition disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleteConfirmText !== "DELETE" || actionLoading}
                className="text-[12px] font-semibold px-4 py-2 rounded-lg bg-red-500 text-white border border-red-500 hover:bg-red-600 transition disabled:opacity-30 disabled:cursor-not-allowed"
              >
                {actionLoading ? "Deleting..." : "Permanently Delete Account"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Icon Components ───

function ChevronDownIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function DangerIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400">
      <circle cx="12" cy="12" r="10" />
      <line x1="10" y1="15" x2="10" y2="9" />
      <line x1="14" y1="15" x2="14" y2="9" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
  );
}