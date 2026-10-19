"use client";
import { useMemo, useState } from "react";
import { UserOption, LeadLog, Assignment } from "../../admin.type";
import { updateLeadLog, verifyLead } from "@/lib/api/lead";
import { CloseIcon } from "@/components/dashboard/Icons";
import { fmtDate } from "../../service/adminservice";
import { AddressSelect } from "./adminsellerAddress";
import { Badge, Row, Section } from "./childhelpercomponent/childhelper";
import { UserSearchSelect } from "./userselect";

const MAX_SELLERS = 3;

// backend se aane wali shape (admin view)


type NewRow = {
  key: string;
  user: UserOption | null;
  addressId: string | null;

};

const emptyRow = (): NewRow => ({
  key: crypto.randomUUID(),
  user: null,
  addressId: null,

});



export function LeadDetailDrawer({
  lead,
  onClose,
  onSaved,
  onVerified,  
}: {
  lead: LeadLog;
  onClose: () => void;
  onSaved: () => void;
   onVerified?: () => void; 
}) {
  const existing = lead.assignments ?? [];
  const existingUserIds = useMemo(() => new Set(existing.map((a) => a.userId)), [existing]);
  const remaining = Math.max(0, MAX_SELLERS - existing.length);
  console.log("here lead", lead)

// 🔒 Agar kisi bhi seller ka status SUCCESS → deal done, no more assigning
const isDealDone = existing.some(
  (a) => (a.status ?? "").toUpperCase() === "SUCCESS"
);

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rows, setRows] = useState<NewRow[]>(remaining > 0 ? [emptyRow()] : []);
  const [verified, setVerified] = useState<boolean>(!!lead.isVerified);
const [verifiedAt, setVerifiedAt] = useState<string | null>(lead.verifiedAt ?? null);
const [verifyingBuyer, setVerifyingBuyer] = useState(false);
const [verifyErr, setVerifyErr] = useState<string | null>(null);
const [note, setNote] = useState<string>(lead.note ?? "");

async function handleVerifyBuyer() {
  if (verifyingBuyer || verified) return;
  if (!note.trim()) { setVerifyErr("Please add the buyer's note first"); return; }  // note zaroori
  setVerifyingBuyer(true);
  setVerifyErr(null);
  try {
    const res: any = await verifyLead(lead.id, note.trim());   // 👈 note bheja
    const data = res?.data?.data;
    setVerified(true);
    setVerifiedAt(data?.verifiedAt ?? new Date().toISOString());
    onVerified?.();
  } catch (e: any) {
    setVerifyErr(e?.response?.data?.message ?? "Verify failed");
  } finally {
    setVerifyingBuyer(false);
  }
}

  const canAdd = existing.length + rows.length < MAX_SELLERS;

  function updateRow(key: string, patch: Partial<NewRow>) {
    setRows((prev) => prev.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  }
  function addRow() {
    if (!canAdd) return;
    setRows((prev) => [...prev, emptyRow()]);
  }
  function removeRow(key: string) {
    setRows((prev) => prev.filter((r) => r.key !== key));
  }

  async function handleSave() {
    setError(null);
    const filled = rows.filter((r) => r.user);

    if (filled.length === 0) {
      setError("Please select at least one new seller");
      return;
    }
    if (existing.length + filled.length > MAX_SELLERS) {
      setError(`Maximum ${MAX_SELLERS} sellers allowed (${existing.length} already assigned)`);
      return;
    }
    if (filled.some((r) => !r.addressId)) {
      setError("Please select an address for each seller");
      return;
    }
    // naye rows aapas me duplicate na ho
    const ids = filled.map((r) => r.user!.id);
    if (new Set(ids).size !== ids.length) {
      setError("You can't select the same user twice");
      return;
    }
    // jo pehle se assigned hai use dobara na bhejo
    const clash = ids.find((id) => existingUserIds.has(id));
    if (clash) {
      setError("This user is already assigned to this lead");
      return;
    }

    setSaving(true);
    try {
      const res = (await updateLeadLog({
        leadLogId: lead.id, // 🔑 ab requirement id (naye LeadLogs nahi banenge)
    
        assignments: filled.map((r) => ({
          userId: r.user!.id,
          addressId: r.addressId,
     
        })),
      })) as any;

      if (res?.status === 201) {
        onSaved();
      } else {
        setError(res?.data?.message ?? "Assign failed");
      }
    } catch (e: any) {
      console.error("Assign failed:", e);
      setError(e?.response?.data?.message ?? "Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  const addrText = (a: Assignment) =>
    a.useraddress
      ? [a.useraddress.address, a.useraddress.city, a.useraddress.state, a.useraddress.pinCode].filter(Boolean).join(", ")
      : "—";

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md h-full bg-slate-900 border-l border-slate-800 shadow-2xl overflow-y-auto">
        {/* header */}
        <div className="sticky top-0 bg-slate-900 border-b border-slate-800 px-5 py-4 flex items-center justify-between">
          <h3 className="text-[15px] font-semibold text-slate-100">{lead.lead.name}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200">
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
            <Row label="Note" value={lead.note ?? "—"} />
          </Section>

          {/* Requirement */}
          <Section title="Requirement / Location">
            <Row label="Requirement" value={lead.requirement} />
            <Row label="City" value={lead.city} />
            <Row label="State" value={lead.state} />
            <Row label="Pincode" value={lead.pinCode} />
          </Section>
                    {/* Buyer verification (assign se pehle zaroori) */}
                  <Section title="Buyer verification">
            {verified ? (
              <div className="space-y-2">
                <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2.5">
                  <p className="text-[12px] font-semibold text-emerald-300">✓ Buyer verified</p>
                  {verifiedAt && (
                    <p className="text-[11px] text-slate-400 mt-0.5">on {fmtDate(verifiedAt)}</p>
                  )}
                </div>
                {note && (
                  <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
                    <p className="text-[11px] text-slate-400 mb-1">Note (sellers ko dikhega)</p>
                    <p className="text-[13px] text-slate-200 whitespace-pre-wrap">{note}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-[12px] text-slate-400">
                  Confirm the buyer over call/WhatsApp, write their statement in the note, then verify. Sellers can only be assigned after verification.
                </p>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={3}
                  placeholder="What the buyer told you (requirement / statement)…"
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-[13px] text-slate-100 placeholder:text-slate-400 outline-none focus:border-orange-500/40 transition resize-none"
                />
                <button
                  onClick={handleVerifyBuyer}
                  disabled={verifyingBuyer}
                  className="w-full text-[13px] font-semibold px-4 py-2.5 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25 transition disabled:opacity-40"
                >
                  {verifyingBuyer ? "Verifying…" : "Verify buyer"}
                </button>
                {verifyErr && <p className="text-[12px] text-rose-400">{verifyErr}</p>}
              </div>
            )}
          </Section>

          {/* Existing assignments (read-only) */}
          <Section title={`Assigned sellers (${existing.length}/${MAX_SELLERS})`}>
            {existing.length === 0 ? (
              <p className="text-[12px] text-slate-400 py-1">No sellers assigned yet.</p>
            ) : (
              <div className="space-y-2">
                {existing.map((a) => (
                  <div key={a.id} className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[13px] font-medium text-slate-100">
                        {a.user?.userName ?? "User"}
                      </span>
                      <div className="flex gap-1.5">
                        {a.isPaid ? <Badge tone="emerald">Paid</Badge> : <Badge tone="amber">Unpaid</Badge>}
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400">{addrText(a)}</p>
                    {lead.note && <p className="text-[11px] text-slate-400 mt-1">Note: {lead.note}</p>}
                  </div>
                ))}
              </div>
            )}
          </Section>

          {/* Add new sellers */}
         {isDealDone ? (
  <div className="rounded-lg border border-slate-700 bg-slate-800/40 px-3 py-2.5">
    <p className="text-[12px] font-semibold text-slate-300">
      🔒 Deal closed — seller assignment is frozen
    </p>
    <p className="text-[11px] text-slate-400 mt-0.5">
      {(() => {
        const winner = existing.find(
          (a) => (a.status ?? "").toUpperCase() === "SUCCESS"
        );
        return winner?.user?.userName
          ? `${winner.user.userName} closed this deal successfully, so no more sellers can be assigned.`
          : "A seller has closed this deal successfully, so no more sellers can be assigned.";
      })()}
    </p>
  </div>
) :remaining > 0 && verified && (
            <div>
              {!editing ? (
                <button
                  onClick={() => setEditing(true)}
                  className="w-full text-[13px] font-semibold px-4 py-2.5 rounded-lg bg-orange-500/15 text-orange-400 border border-orange-500/30 hover:bg-orange-500/25 transition"
                >
                  {existing.length === 0 ? "Assign sellers" : `Add more (${remaining} left)`}
                </button>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-semibold text-slate-300">
                      New sellers ({existing.length + rows.length}/{MAX_SELLERS})
                    </span>
                    <button
                      onClick={addRow}
                      disabled={!canAdd}
                      className="text-[12px] font-medium text-orange-400 hover:text-orange-300 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      + Add seller
                    </button>
                  </div>

                  {rows.map((r, idx) => (
                    <div key={r.key} className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/50 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[12px] text-slate-400">New seller {idx + 1}</span>
                        {rows.length > 1 && (
                          <button onClick={() => removeRow(r.key)} className="text-[11px] text-rose-400 hover:text-rose-300">
                            Remove
                          </button>
                        )}
                      </div>

                      <div>
                        <label className="block text-[12px] text-slate-400 mb-1.5">Assign to user</label>
                        <UserSearchSelect
                          value={r.user}
                          onChange={(u) => updateRow(r.key, { user: u, addressId: null })}
                        />
                      </div>

                      {r.user && (
                        <div>
                          <label className="block text-[12px] text-slate-400 mb-1.5">Select address</label>
                          <AddressSelect
                            userId={r.user.id}
                            value={r.addressId}
                            onChange={(addrId) => updateRow(r.key, { addressId: addrId })}
                          />
                        </div>
                      )}

                      {/* <div className="flex items-center justify-between">
                        <span className="text-[12px] text-slate-400">Mark as verified</span>
                        <button
                          onClick={() => updateRow(r.key, { isVerified: !r.isVerified })}
                          className={`relative w-11 h-6 rounded-full transition ${r.isVerified ? "bg-emerald-500/70" : "bg-slate-700"}`}
                        >
                          <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${r.isVerified ? "translate-x-5" : ""}`} />
                        </button>
                      </div> */}

                      {/* <div>
                        <label className="block text-[12px] text-slate-400 mb-1.5">Note</label>
                        <textarea
                          value={r.note}
                          onChange={(e) => updateRow(r.key, { note: e.target.value })}
                          rows={2}
                          placeholder="Add a note…"
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-[13px] text-slate-100 placeholder:text-slate-400 outline-none focus:border-orange-500/40 transition resize-none"
                        />
                      </div> */}
                    </div>
                  ))}

                  {error && <p className="text-[12px] text-rose-400">{error}</p>}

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
{remaining === 0 && !isDealDone && (
  <p className="text-[12px] text-slate-400 text-center">
    Max 3 sellers assigned. No slots left.
  </p>
)}
        </div>
      </div>
    </div>
  );
}