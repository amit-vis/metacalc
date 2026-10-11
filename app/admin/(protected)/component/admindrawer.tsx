"use client";
import { useMemo, useState } from "react";
import { UserOption, LeadLog, Assignment } from "../../admin.type";
import { updateLeadLog } from "@/lib/api/lead";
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
  note: string;
  isVerified: boolean;
};

const emptyRow = (): NewRow => ({
  key: crypto.randomUUID(),
  user: null,
  addressId: null,
  note: "",
  isVerified: false,
});

export function LeadDetailDrawer({
  lead,
  onClose,
  onSaved,
}: {
  lead: LeadLog;
  onClose: () => void;
  onSaved: () => void;
}) {
  const existing = lead.assignments ?? [];
  const existingUserIds = useMemo(() => new Set(existing.map((a) => a.userId)), [existing]);
  const remaining = Math.max(0, MAX_SELLERS - existing.length);

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rows, setRows] = useState<NewRow[]>(remaining > 0 ? [emptyRow()] : []);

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
      setError("Kam se kam ek naya seller select karein");
      return;
    }
    if (existing.length + filled.length > MAX_SELLERS) {
      setError(`Max ${MAX_SELLERS} sellers (already ${existing.length} assigned)`);
      return;
    }
    if (filled.some((r) => !r.addressId)) {
      setError("Har seller ke liye address select karein");
      return;
    }
    // naye rows aapas me duplicate na ho
    const ids = filled.map((r) => r.user!.id);
    if (new Set(ids).size !== ids.length) {
      setError("Ek hi user do baar select nahi kar sakte");
      return;
    }
    // jo pehle se assigned hai use dobara na bhejo
    const clash = ids.find((id) => existingUserIds.has(id));
    if (clash) {
      setError("Ye user is lead par pehle se assigned hai");
      return;
    }

    setSaving(true);
    try {
      const res = (await updateLeadLog({
        leadLogId: lead.id, // 🔑 ab requirement id (naye LeadLogs nahi banenge)
        assignments: filled.map((r) => ({
          userId: r.user!.id,
          addressId: r.addressId,
          note: r.note.trim() || null,
          isVerified: r.isVerified,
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

          {/* Requirement */}
          <Section title="Requirement / Location">
            <Row label="Requirement" value={lead.requirement} />
            <Row label="City" value={lead.city} />
            <Row label="State" value={lead.state} />
            <Row label="Pincode" value={lead.pinCode} />
            <Row label="Status" value={lead.status} />
          </Section>

          {/* Existing assignments (read-only) */}
          <Section title={`Assigned sellers (${existing.length}/${MAX_SELLERS})`}>
            {existing.length === 0 ? (
              <p className="text-[12px] text-slate-500 py-1">Abhi koi seller assigned nahi.</p>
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
                        {a.isVerified ? <Badge tone="emerald">Verified</Badge> : <Badge tone="amber">Unverified</Badge>}
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-500">{addrText(a)}</p>
                    {a.note && <p className="text-[11px] text-slate-400 mt-1">Note: {a.note}</p>}
                  </div>
                ))}
              </div>
            )}
          </Section>

          {/* Add new sellers */}
          {remaining > 0 && (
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
                        <span className="text-[12px] text-slate-500">New seller {idx + 1}</span>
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

                      <div className="flex items-center justify-between">
                        <span className="text-[12px] text-slate-400">Mark as verified</span>
                        <button
                          onClick={() => updateRow(r.key, { isVerified: !r.isVerified })}
                          className={`relative w-11 h-6 rounded-full transition ${r.isVerified ? "bg-emerald-500/70" : "bg-slate-700"}`}
                        >
                          <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${r.isVerified ? "translate-x-5" : ""}`} />
                        </button>
                      </div>

                      <div>
                        <label className="block text-[12px] text-slate-400 mb-1.5">Note</label>
                        <textarea
                          value={r.note}
                          onChange={(e) => updateRow(r.key, { note: e.target.value })}
                          rows={2}
                          placeholder="Add a note…"
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-[13px] text-slate-100 placeholder:text-slate-600 outline-none focus:border-orange-500/40 transition resize-none"
                        />
                      </div>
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

          {remaining === 0 && (
            <p className="text-[12px] text-slate-500 text-center">Max 3 sellers assigned. Koi slot nahi bacha.</p>
          )}
        </div>
      </div>
    </div>
  );
}