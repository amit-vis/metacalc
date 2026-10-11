"use client";
import { updateLeadStatus } from "@/lib/api/lead";
import { useState } from "react";
import { Assignment, LeadLog } from "../../admin.type";

const STATUS_OPTIONS = [
  { value: "SUCCESS", label: "Success" },
  { value: "UNSUCCESS", label: "Unsuccess" },
  { value: "CLOSE", label: "Close" },
];

export function StatusCell({
  assignments,
  onUpdated,
}: {
  assignments?: Assignment[];
  onUpdated: () => void;
}) {
  const list = assignments ?? [];
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  if (list.length === 0) {
    return <span className="text-[12px] text-slate-600">No sellers</span>;
  }

  const handleChange = async (id: string, status: string) => {
    if (!status) return;
    setUpdatingId(id);
    try {
      await updateLeadStatus({ id, status });
      onUpdated(); // refetch — kyunki SUCCESS pe baaki auto-CLOSE ho jaate hain
    } catch (e) {
      console.error("Status update failed:", e);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    // row click (drawer open) ko rokne ke liye stopPropagation zaroori hai
    <div className="flex flex-col gap-1.5" onClick={(e) => e.stopPropagation()}>
      {list.map((a) => {
        const known = STATUS_OPTIONS.some((o) => o.value === a.status);
        return (
          <div key={a.id} className="flex items-center gap-2">
            {a.user?.userName && (
              <span className="text-[11px] text-slate-400 truncate max-w-[80px]">
                {a.user.userName}
              </span>
            )}
            <select
              value={known ? a.status : ""}
              disabled={updatingId === a.id}
              onChange={(e) => handleChange(a.id, e.target.value)}
              className="h-8 bg-slate-900 border border-slate-800 rounded-md px-2 text-[12px] text-slate-100 outline-none focus:border-orange-500/40 cursor-pointer disabled:opacity-40"
            >
              <option value="" disabled>
                {updatingId === a.id ? "Updating…" : "Select"}
              </option>
              {STATUS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        );
      })}
    </div>
  );
}