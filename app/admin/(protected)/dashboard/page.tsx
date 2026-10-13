// app/admin/dashboard/assign-leads/page.tsx
"use client";

import { useEffect, useState, useCallback } from "react";
import AdminNavbar from "../component/Adminnavbar";
import { getAllLeads } from "@/lib/api/lead";

import { CloseIcon, SearchIcon } from "@/components/dashboard/Icons";
import { LeadLog } from "../../admin.type";
import { LeadDetailDrawer } from "../component/admindrawer";
import { Badge, Th } from "../component/childhelpercomponent/childhelper";
import { StatusCell } from "../component/status";

// ─── Types (backend shape) ───
function AssignSummary({ lead }: { lead: LeadLog }) {
  const list = lead.assignments ?? [];
  const paid = list.filter((a) => a.isPaid).length;
  return (
    <div className="flex flex-wrap gap-1.5">
      {lead.isVerified ? (
        <Badge tone="emerald">Buyer verified</Badge>
      ) : (
        <Badge tone="amber">Not verified</Badge>
      )}
      {list.length === 0 ? (
        <Badge tone="slate">Unassigned</Badge>
      ) : (
        <Badge tone="slate">{list.length}/3 assigned</Badge>
      )}
      {paid > 0 && <Badge tone="emerald">{paid} paid</Badge>}
    </div>
  );
}

export default function AssignLeadsPage() {
  const [leads, setLeads] = useState<LeadLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1 });
  console.log("here is the", leads)

  // filters
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [verified, setVerified] = useState<"all" | "true" | "false">("all");
  const [sortBy, setSortBy] = useState<"latest" | "oldest">("latest");
  const [page, setPage] = useState(1);
  const limit = 10;

  // detail drawer
  const [active, setActive] = useState<LeadLog | null>(null);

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
      if (verified !== "all") params.isVerified = verified; // "true" | "false"

      const res = await getAllLeads(params);
      const result = res?.result;
      if (result?.data) {
        setLeads(result.data);
        setMeta({
          total: result.total ?? 0,
          page: result.page ?? 1,
          totalPages: result.totalPages ?? 1,
        });
      }
    } catch (e) {
      console.error("Error fetching leads:", e);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, verified, sortBy, page]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);


  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100">
      <AdminNavbar active="assign" />

      <main className="flex-1 overflow-auto p-4 sm:p-6">
        <h1 className="text-[15px] font-bold text-slate-100 mb-4">Assign Leads</h1>

        {/* ─── Filters ─── */}
        <div className="mb-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600">
              <SearchIcon />
            </span>
            <input
              type="text"
              placeholder="Search name, phone, email, pincode, state…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-10 bg-slate-900/40 border border-slate-800 rounded-lg pl-9 pr-9 text-[13px] text-slate-100 placeholder:text-slate-600 outline-none focus:border-orange-500/40 transition"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200"
              >
                <CloseIcon />
              </button>
            )}
          </div>

          <select
            value={verified}
            onChange={(e) => {
              setVerified(e.target.value as "all" | "true" | "false");
              setPage(1);
            }}
            className="h-10 bg-slate-900/40 border border-slate-800 rounded-lg px-3 text-[13px] text-slate-100 outline-none focus:border-orange-500/40 cursor-pointer"
          >
            <option value="all">All</option>
            <option value="true">Verified</option>
            <option value="false">Not verified</option>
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

        {/* ─── Table ─── */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="text-slate-500 border-b border-slate-800 text-left">
                  <Th>Name</Th>
                  <Th>Phone</Th>
                  <Th>Pincode</Th>
                  <Th>City</Th>
                  <Th>State</Th>
                  <Th>Status</Th>
                  <Th>Update Status</Th>
            
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                      Loading leads…
                    </td>
                  </tr>
                ) : leads.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                      No leads found.
                    </td>
                  </tr>
                ) : (
             leads.map((lead) => (
  <tr
    key={lead.id}
    onClick={() => setActive(lead)}
    className="border-b border-slate-800/60 last:border-0 hover:bg-slate-800/30 cursor-pointer transition"
  >
    <td className="px-4 py-3 font-medium text-slate-100">{lead.lead.name}</td>
    <td className="px-4 py-3 text-slate-300">{lead.lead.phoneNumber}</td>
    <td className="px-4 py-3 text-slate-300">{lead?.pinCode ?? "—"}</td>
    <td className="px-4 py-3 text-slate-300">{lead?.city ?? "—"}</td>
    <td className="px-4 py-3 text-slate-300">{lead?.state ?? "—"}</td>
    <td className="px-4 py-3">
      <AssignSummary lead={lead} />
    </td>
    <td className="px-4 py-3">
  <StatusCell assignments={lead.assignments} onUpdated={fetchLeads} />
</td>
  </tr>
))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ─── Pagination ─── */}
        <div className="mt-3 flex items-center justify-between">
          <p className="text-[12px] text-slate-500">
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

      {/* ─── Detail drawer ─── */}
      {active && (
        <LeadDetailDrawer
          lead={active}
          onClose={() => setActive(null)}
          onSaved={() => {
            setActive(null);
            fetchLeads();
          }}
            onVerified={() => {
  fetchLeads();
  setActive((prev) => (prev ? { ...prev, isVerified: true } : prev));
}}
        />
      )}
    </div>
  );
}





