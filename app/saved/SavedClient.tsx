"use client";
import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  getAllCalcs,
  deleteCalc,
  clearAllCalcs,
  updateCalcNote,
  toggleCompare,
  clearCompareFlags,
  SavedCalc,
} from "@/lib/calcDB";

export default function SavedClient() {
  const [calcs, setCalcs] = useState<SavedCalc[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [editingNote, setEditingNote] = useState<string | null>(null);
  const [noteText, setNoteText] = useState("");
  const [compareMode, setCompareMode] = useState(false);
  const [showConfirmClear, setShowConfirmClear] = useState(false);

  // ── Load ──
  const load = useCallback(async () => {
    try {
      const data = await getAllCalcs();
      setCalcs(data);
    } catch {
      setCalcs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // ── Actions ──
  const handleDelete = async (id: string) => {
    try {
      await deleteCalc(id);
      setCalcs((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const handleClearAll = async () => {
    await clearAllCalcs();
    setCalcs([]);
    setShowConfirmClear(false);
  };

  const handleNoteUpdate = async (id: string) => {
    await updateCalcNote(id, noteText);
    setCalcs((prev) =>
      prev.map((c) => (c.id === id ? { ...c, note: noteText } : c))
    );
    setEditingNote(null);
    setNoteText("");
  };

  const handleToggleCompare = async (id: string) => {
    const newState = await toggleCompare(id).catch(() => false);
    setCalcs((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isCompare: newState } : c))
    );
  };

  const handleClearCompare = async () => {
    await clearCompareFlags();
    setCalcs((prev) => prev.map((c) => ({ ...c, isCompare: false })));
    setCompareMode(false);
  };

  // ── Filter ──
  const categories = [...new Set(calcs.map((c) => c.category))];
  const compareList = calcs.filter((c) => c.isCompare);

  const filtered = calcs.filter((c) => {
    if (filter !== "all" && c.category !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        c.calcType.toLowerCase().includes(q) ||
        c.material.toLowerCase().includes(q) ||
        (c.note || "").toLowerCase().includes(q) ||
        c.inputs.some(
          (i) =>
            i.label.toLowerCase().includes(q) || String(i.value).toLowerCase().includes(q)
        )
      );
    }
    return true;
  });

  // ── Formatters ──
  const fmt = (w: number) =>
    w < 0.01
      ? `${(w * 1000).toFixed(2)} g`
      : w < 1
      ? `${(w * 1000).toFixed(1)} g`
      : `${w.toFixed(3)} kg`;

  const timeAgo = (ts: number) => {
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 7) return `${days}d ago`;
    return new Date(ts).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#0a0f1a" }}>
        <p style={{ color: "#64748b", fontSize: 14 }}>Loading saved calculations...</p>
      </div>
    );
  }

  return (
    <div>
      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-[22px] font-extrabold text-slate-100">
          📌 Saved Calculations
        </h1>
        <Link
          href="/"
          className="text-[12px] px-3 py-1.5 rounded-lg"
          style={{ color: "#f97316", background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)" }}
        >
          ← Back
        </Link>
      </div>
      <p className="text-slate-500 text-[13px] mb-4">
        {calcs.length} calculation{calcs.length !== 1 ? "s" : ""} saved offline
        on this device
      </p>

      {calcs.length === 0 ? (
        /* ── Empty State ── */
        <div
          className="rounded-xl p-8 text-center"
          style={{ background: "#111827", border: "1px solid #1e293b" }}
        >
          <span style={{ fontSize: 48 }}>📭</span>
          <p
            style={{
              color: "#94a3b8",
              fontSize: 15,
              fontWeight: 600,
              marginTop: 12,
            }}
          >
            No saved calculations yet
          </p>
          <p style={{ color: "#475569", fontSize: 12, marginTop: 4 }}>
            Use any calculator and tap &quot;Save Calculation&quot; to store
            results here
          </p>
          <Link
            href="/"
            className="inline-block mt-4 px-5 py-2 rounded-lg text-[13px] font-bold"
            style={{
              background: "#f97316",
              color: "#000",
            }}
          >
            Go to Calculators
          </Link>
        </div>
      ) : (
        <>
          {/* ── Search + Filter Bar ── */}
          <div className="flex flex-col gap-3 mb-4">
            {/* Search */}
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round">
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </div>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search saved calculations..."
                className="w-full pl-9 pr-4 py-2.5 rounded-lg outline-none text-[13px]"
                style={{
                  background: "#0f172a",
                  color: "#f1f5f9",
                  border: "1.5px solid #334155",
                }}
              />
            </div>

            {/* Category Pills + Actions */}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setFilter("all")}
                  className="px-2.5 py-1 rounded-md text-[11px] font-bold"
                  style={{
                    background: filter === "all" ? "rgba(249,115,22,0.15)" : "#0f172a",
                    color: filter === "all" ? "#f97316" : "#64748b",
                    border: `1px solid ${filter === "all" ? "#f97316" : "#1e293b"}`,
                  }}
                >
                  All ({calcs.length})
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className="px-2.5 py-1 rounded-md text-[11px] font-bold"
                    style={{
                      background: filter === cat ? "rgba(249,115,22,0.15)" : "#0f172a",
                      color: filter === cat ? "#f97316" : "#64748b",
                      border: `1px solid ${filter === cat ? "#f97316" : "#1e293b"}`,
                    }}
                  >
                    {cat} ({calcs.filter((c) => c.category === cat).length})
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                {/* Compare Toggle */}
                <button
                  onClick={() => {
                    if (compareMode) handleClearCompare();
                    else setCompareMode(true);
                  }}
                  className="px-2.5 py-1 rounded-md text-[11px] font-bold"
                  style={{
                    background: compareMode ? "rgba(56,189,248,0.15)" : "#0f172a",
                    color: compareMode ? "#38bdf8" : "#64748b",
                    border: `1px solid ${compareMode ? "#38bdf8" : "#1e293b"}`,
                  }}
                >
                  {compareMode ? `⚖️ Comparing (${compareList.length})` : "⚖️ Compare"}
                </button>

                {/* Clear All */}
                <button
                  onClick={() => setShowConfirmClear(true)}
                  className="px-2.5 py-1 rounded-md text-[11px] font-bold"
                  style={{
                    color: "#ef4444",
                    background: "rgba(239,68,68,0.08)",
                    border: "1px solid rgba(239,68,68,0.2)",
                  }}
                >
                  🗑 Clear All
                </button>
              </div>
            </div>
          </div>

          {/* ── Confirm Clear Modal ── */}
          {showConfirmClear && (
            <div
              className="mb-4 rounded-xl p-4 flex items-center justify-between"
              style={{
                background: "rgba(239,68,68,0.08)",
                border: "1.5px solid rgba(239,68,68,0.3)",
              }}
            >
              <p style={{ color: "#fca5a5", fontSize: 13 }}>
                Delete all {calcs.length} calculations? This cannot be undone.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={handleClearAll}
                  className="px-3 py-1.5 rounded-lg text-[12px] font-bold"
                  style={{ background: "#ef4444", color: "#fff" }}
                >
                  Yes, Delete All
                </button>
                <button
                  onClick={() => setShowConfirmClear(false)}
                  className="px-3 py-1.5 rounded-lg text-[12px]"
                  style={{ color: "#94a3b8", background: "#1e293b" }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* ── Compare Table ── */}
          {compareMode && compareList.length >= 2 && (
            <div
              className="mb-5 rounded-xl overflow-hidden"
              style={{ border: "1.5px solid #38bdf8" }}
            >
              <div
                className="px-4 py-2.5 flex items-center justify-between"
                style={{
                  background: "rgba(56,189,248,0.08)",
                  borderBottom: "1px solid rgba(56,189,248,0.2)",
                }}
              >
                <span
                  style={{
                    color: "#38bdf8",
                    fontWeight: 700,
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  ⚖️ Comparison ({compareList.length} items)
                </span>
                <button
                  onClick={handleClearCompare}
                  className="text-[11px] px-2 py-1 rounded"
                  style={{ color: "#64748b", background: "#1e293b" }}
                >
                  Clear
                </button>
              </div>
              <div className="overflow-x-auto">
                <table
                  className="w-full border-collapse"
                  style={{ minWidth: 500 }}
                >
                  <thead>
                    <tr style={{ background: "#0c1222" }}>
                      {[
                        "Property",
                        ...compareList.map((c) => c.calcType),
                      ].map((h, i) => (
                        <th
                          key={i}
                          className="px-4 py-2 text-left"
                          style={{
                            fontSize: 11,
                            color: i === 0 ? "#64748b" : "#f97316",
                            fontWeight: 700,
                            borderBottom: "1px solid #1e293b",
                          }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        label: "Material",
                        get: (c: SavedCalc) => c.material.split(" (")[0],
                      },
                      {
                        label: "Dimensions",
                        get: (c: SavedCalc) =>
                          c.inputs
                            .map((i) => `${i.value}${i.unit}`)
                            .join(" × "),
                      },
                      {
                        label: "Unit Weight",
                        get: (c: SavedCalc) => fmt(c.unitWeight),
                      },
                      {
                        label: "Pieces",
                        get: (c: SavedCalc) => String(c.pieces),
                      },
                      {
                        label: "Total Weight",
                        get: (c: SavedCalc) => fmt(c.totalWeight),
                        highlight: true,
                      },
                      {
                        label: "Density",
                        get: (c: SavedCalc) => `${c.density} kg/m³`,
                      },
                      {
                        label: "Rate",
                        get: (c: SavedCalc) => (c.costPerKg != null ? `₹${c.costPerKg}/kg` : "—"),
                      },
                      {
                        label: "Est. Cost",
                        get: (c: SavedCalc) => (c.totalCost != null ? `₹${c.totalCost.toLocaleString("en-IN", { maximumFractionDigits: 2 })}` : "—"),
                        highlight: true,
                      },
                    ].map((row) => (
                      <tr
                        key={row.label}
                        style={{ borderBottom: "1px solid #1e293b" }}
                      >
                        <td
                          className="px-4 py-2"
                          style={{
                            color: "#64748b",
                            fontSize: 12,
                            fontWeight: 600,
                          }}
                        >
                          {row.label}
                        </td>
                        {compareList.map((c) => (
                          <td
                            key={c.id}
                            className="px-4 py-2"
                            style={{
                              color: row.highlight ? "#4ade80" : "#e2e8f0",
                              fontSize: 13,
                              fontFamily: "monospace",
                              fontWeight: row.highlight ? 700 : 500,
                            }}
                          >
                            {row.get(c)}
                          </td>
                        ))}
                      </tr>
                    ))}
                    {/* Note row */}
                    <tr style={{ borderBottom: "1px solid #1e293b" }}>
                      <td
                        className="px-4 py-2"
                        style={{ color: "#64748b", fontSize: 12, fontWeight: 600 }}
                      >
                        Note
                      </td>
                      {compareList.map((c) => (
                        <td
                          key={c.id}
                          className="px-4 py-2"
                          style={{
                            color: "#94a3b8",
                            fontSize: 11,
                            fontStyle: c.note ? "normal" : "italic",
                          }}
                        >
                          {c.note || "—"}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {compareMode && compareList.length < 2 && (
            <div
              className="mb-4 rounded-lg p-3 text-center"
              style={{
                background: "rgba(56,189,248,0.05)",
                border: "1px solid rgba(56,189,248,0.15)",
              }}
            >
              <p style={{ color: "#38bdf8", fontSize: 12 }}>
                Select at least 2 calculations to compare — tap the ⚖️ icon on
                cards below
              </p>
            </div>
          )}

          {/* ── Cards ── */}
          <div className="space-y-3">
            {filtered.map((calc) => (
              <div
                key={calc.id}
                className="rounded-xl overflow-hidden"
                style={{
                  border: `1.5px solid ${
                    calc.isCompare ? "#38bdf8" : "#1e293b"
                  }`,
                  background: calc.isCompare
                    ? "rgba(56,189,248,0.03)"
                    : "#111827",
                }}
              >
                {/* Card Header */}
                <div
                  className="px-4 py-2.5 flex items-center justify-between"
                  style={{
                    borderBottom: "1px solid #1e293b",
                    background: "rgba(0,0,0,0.2)",
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      style={{
                        color: "#f97316",
                        fontWeight: 700,
                        fontSize: 13,
                      }}
                    >
                      {calc.calcType}
                    </span>
                    <span
                      style={{
                        color: "#334155",
                        fontSize: 11,
                      }}
                    >
                      •
                    </span>
                    <span style={{ color: "#475569", fontSize: 11 }}>
                      {timeAgo(calc.savedAt)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {compareMode && (
                      <button
                        onClick={() => handleToggleCompare(calc.id)}
                        className="px-2 py-1 rounded text-[11px]"
                        style={{
                          background: calc.isCompare
                            ? "rgba(56,189,248,0.15)"
                            : "#1e293b",
                          color: calc.isCompare ? "#38bdf8" : "#64748b",
                        }}
                      >
                        ⚖️
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(calc.id)}
                      className="px-2 py-1 rounded text-[11px]"
                      style={{
                        color: "#ef4444",
                        background: "rgba(239,68,68,0.08)",
                      }}
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4">
                  {/* Inputs */}
                  <div className="flex flex-wrap gap-3 mb-3">
                    {calc.inputs.map((inp, i) => (
                      <div key={i}>
                        <p
                          style={{
                            color: "#475569",
                            fontSize: 9,
                            textTransform: "uppercase",
                            letterSpacing: "0.1em",
                          }}
                        >
                          {inp.label}
                        </p>
                        <p
                          style={{
                            color: "#e2e8f0",
                            fontSize: 14,
                            fontFamily: "monospace",
                            fontWeight: 700,
                          }}
                        >
                          {inp.value}
                          <span
                            style={{
                              color: "#f97316",
                              fontSize: 10,
                              marginLeft: 2,
                            }}
                          >
                            {inp.unit}
                          </span>
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Results Grid */}
                  <div
                    className="grid grid-cols-4 gap-3 pt-3"
                    style={{ borderTop: "1px solid #1e293b" }}
                  >
                    <div>
                      <p style={{ color: "#475569", fontSize: 9, textTransform: "uppercase" }}>Unit Wt</p>
                      <p style={{ color: "#f1f5f9", fontSize: 14, fontFamily: "monospace", fontWeight: 700 }}>{fmt(calc.unitWeight)}</p>
                    </div>
                    <div>
                      <p style={{ color: "#475569", fontSize: 9, textTransform: "uppercase" }}>Total</p>
                      <p style={{ color: "#f97316", fontSize: 14, fontFamily: "monospace", fontWeight: 700 }}>{fmt(calc.totalWeight)}</p>
                    </div>
                    <div>
                      <p style={{ color: "#475569", fontSize: 9, textTransform: "uppercase" }}>Material</p>
                      <p style={{ color: "#94a3b8", fontSize: 11, fontWeight: 600 }}>{calc.material.split(" (")[0]}</p>
                    </div>
                    <div>
                      <p style={{ color: "#475569", fontSize: 9, textTransform: "uppercase" }}>Est. Cost</p>
                      <p style={{ color: "#4ade80", fontSize: 14, fontFamily: "monospace", fontWeight: 700 }}>{calc.totalCost != null ? `₹${Math.round(calc.totalCost).toLocaleString("en-IN")}` : "—"}</p>
                    </div>
                  </div>

                  {/* Note */}
                  {editingNote === calc.id ? (
                    <div className="mt-3 flex items-center gap-2">
                      <input
                        type="text"
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        className="flex-1 px-3 py-1.5 rounded-lg outline-none text-[12px]"
                        style={{ background: "#0f172a", color: "#f1f5f9", border: "1px solid #334155" }}
                        maxLength={100}
                        autoFocus
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleNoteUpdate(calc.id);
                          if (e.key === "Escape") setEditingNote(null);
                        }}
                      />
                      <button
                        onClick={() => handleNoteUpdate(calc.id)}
                        className="text-[11px] px-2 py-1.5 rounded"
                        style={{ color: "#4ade80", background: "rgba(74,222,128,0.1)" }}
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <div
                      className="mt-3 flex items-center gap-2 cursor-pointer"
                      onClick={() => {
                        setEditingNote(calc.id);
                        setNoteText(calc.note || "");
                      }}
                    >
                      <span style={{ fontSize: 11, color: "#475569" }}>📝</span>
                      <span
                        style={{
                          fontSize: 11,
                          color: calc.note ? "#94a3b8" : "#334155",
                          fontStyle: calc.note ? "normal" : "italic",
                        }}
                      >
                        {calc.note || "Add a note..."}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && calcs.length > 0 && (
            <div className="text-center py-8">
              <p style={{ color: "#475569", fontSize: 13 }}>
                No calculations match your search/filter
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}