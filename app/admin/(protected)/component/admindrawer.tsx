"use client"
import { useState } from "react";
import { LeadLog, LeadRow, UserOption } from "../../admin.type";
import { updateLeadLog } from "@/lib/api/lead";
import { CloseIcon } from "@/components/dashboard/Icons";
import { fmtDate } from "../../service/adminservice";
import { AddressSelect } from "./adminsellerAddress";
import { Badge, Row, Section } from "./childhelpercomponent/childhelper";
import { UserSearchSelect } from "./userselect";

export function LeadDetailDrawer({
  lead,
  onClose,
  onSaved,
}: {
  lead: LeadLog;
  onClose: () => void;
  onSaved: () => void;
}) {
  const log = lead;

  // "assign button" tabhi dikhega jab: (userId assign nahi YA verify nahi) AUR note empty
  const needsAction =
    !!log && (!log.userId || !log.isVerified) && !log.note?.trim();

  const [editing, setEditing] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserOption | null>(
    log?.user ? { id: log.user.id, userName: log.user.userName } : null
  );
  const [isVerified, setIsVerified] = useState<boolean>(log?.isVerified ?? false);
  const [note, setNote] = useState<string>(log?.note ?? "");
  const [saving, setSaving] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
  log?.addressId ?? null
);

  async function handleSave() {
    if (!log) return;
    if (selectedUser && !selectedAddressId) {
  alert("Please select an address for this user");
  return;
}
    setSaving(true);
    try {
      const res = await updateLeadLog({
        id: log.id,
        userId: selectedUser?.id || null,
          addressId: selectedUser ? selectedAddressId : null,
        isVerified,
        note: note.trim() || null,
      });
      if (res?.success ?? res?.status === 200) {
        onSaved();
      }
    } catch (e) {
      console.error("Update failed:", e);
    } finally {
      setSaving(false);
    }
  }

  const assignedUser =
    log?.user?.userName ?? (log?.userId ? "Assigned" : undefined);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md h-full bg-slate-900 border-l border-slate-800 shadow-2xl overflow-y-auto">
        {/* header */}
        <div className="sticky top-0 bg-slate-900 border-b border-slate-800 px-5 py-4 flex items-center justify-between">
          <h3 className="text-[15px] font-semibold text-slate-100">{lead.lead.name}</h3>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-200">
            <CloseIcon />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Lead info */}
          <Section title="Lead details">
            <Row label="Phone" value={lead.lead.phoneNumber} />
            <Row label="Email" value={lead.lead.emailId ?? "—"} />
            <Row label="Rating" value={lead.lead.rating != null ? String(lead.lead.rating) : "—"} />
            <Row label="Created" value={fmtDate(lead.createdAt)} />
          </Section>

          {/* Lead log info */}
          {log && (
            <Section title="Requirement / Location">
              <Row label="Requirement" value={log.requirement} />
              <Row label="City" value={log.city} />
              <Row label="State" value={log.state} />
              <Row label="Pincode" value={log.pinCode} />
                <Row
      label="Address"
      value={
        log.useraddress
          ? [log.useraddress.address, log.useraddress.city, log.useraddress.state, log.useraddress.pinCode]
              .filter(Boolean)
              .join(", ")
          : "—"
      }
    />
              <Row label="Status" value={log.status} />
              <div className="flex items-center justify-between py-1.5">
                <span className="text-[12px] text-slate-500">Verified</span>
                {log.isVerified ? (
                  <Badge tone="emerald">Yes</Badge>
                ) : (
                  <Badge tone="amber">No</Badge>
                )}
              </div>
              <Row label="Assigned to" value={assignedUser ?? "Unassigned"} />
              <Row label="Note" value={log.note?.trim() || "—"} />
            </Section>
          )}

          {/* Assign / Verify / Note */}
          {log && (
            <div>
              {!editing ? (
                needsAction ? (
                  <button
                    onClick={() => setEditing(true)}
                    className="w-full text-[13px] font-semibold px-4 py-2.5 rounded-lg bg-orange-500/15 text-orange-400 border border-orange-500/30 hover:bg-orange-500/25 transition"
                  >
                    Assign &amp; Verify
                  </button>
                ) : (
                  <button
                    onClick={() => setEditing(true)}
                    className="text-[12px] font-medium text-slate-400 hover:text-slate-100 underline underline-offset-2"
                  >
                    Edit details
                  </button>
                )
              ) : (
                <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-950/50 p-4">
                  {/* user search-select */}
                  <div>
                    <label className="block text-[12px] text-slate-400 mb-1.5">
                      Assign to user
                    </label>
                     <UserSearchSelect
    value={selectedUser}
    onChange={(u) => {
      setSelectedUser(u);
      setSelectedAddressId(null);   // 🔑 user change → purana address hata do
    }}
  />
                  </div>

                  {selectedUser && (
  <div>
    <label className="block text-[12px] text-slate-400 mb-1.5">
      Select address
    </label>
    <AddressSelect
      userId={selectedUser.id}
      value={selectedAddressId}
      onChange={setSelectedAddressId}
    />
  </div>
)}

                  {/* verify toggle */}
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-slate-400">Mark as verified</span>
                    <button
                      onClick={() => setIsVerified((v) => !v)}
                      className={`relative w-11 h-6 rounded-full transition ${
                        isVerified ? "bg-emerald-500/70" : "bg-slate-700"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                          isVerified ? "translate-x-5" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {/* note textarea */}
                  <div>
                    <label className="block text-[12px] text-slate-400 mb-1.5">Note</label>
                    <textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      rows={3}
                      placeholder="Add a note…"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-[13px] text-slate-100 placeholder:text-slate-600 outline-none focus:border-orange-500/40 transition resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-2 justify-end">
                    <button
                      onClick={() => setEditing(false)}
                      disabled={saving}
                      className="text-[12px] font-medium text-slate-400 hover:text-slate-100 px-4 py-2 rounded-lg border border-slate-800 hover:bg-slate-800/50 transition disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      disabled={saving}
                      className="text-[12px] font-semibold px-4 py-2 rounded-lg bg-orange-500 text-white border border-orange-500 hover:bg-orange-600 transition disabled:opacity-40"
                    >
                      {saving ? "Saving…" : "Save"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}