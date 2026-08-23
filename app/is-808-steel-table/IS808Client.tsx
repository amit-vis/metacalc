"use client";
import React, { useState, useMemo, useCallback, useRef } from "react";
import { ALL_SECTIONS, ALL_CATEGORIES, CATEGORY_INFO, SectionCategory, SteelSection } from "../../lib/Is808data";
import { Breadcrumb, AD, FAQ } from "@/components/ui";
import { RouteData } from "@/lib/data";

type SortKey = "designation" | "depth" | "weightPerM" | "area" | "Ixx" | "Zxx";
type SortDir = "asc" | "desc";

// ── Column config ──
const COLUMNS: { key: SortKey | "flangeWidth" | "webThickness" | "flangeThickness" | "Iyy" | "Zyy"; label: string; unit: string; mobile?: boolean }[] = [
  { key: "designation",     label: "Section",      unit: "",     mobile: true  },
  { key: "depth",           label: "Depth",        unit: "mm",   mobile: true  },
  { key: "flangeWidth",     label: "Flange W",     unit: "mm",   mobile: false },
  { key: "webThickness",    label: "Web t",        unit: "mm",   mobile: false },
  { key: "flangeThickness", label: "Flange t",     unit: "mm",   mobile: false },
  { key: "weightPerM",      label: "Wt/m",         unit: "kg/m", mobile: true  },
  { key: "area",            label: "Area",         unit: "cm²",  mobile: false },
  { key: "Ixx",             label: "Ixx",          unit: "cm⁴",  mobile: false },
  { key: "Iyy",             label: "Iyy",          unit: "cm⁴",  mobile: false },
  { key: "Zxx",             label: "Zxx",          unit: "cm³",  mobile: false },
  { key: "Zyy",             label: "Zyy",          unit: "cm³",  mobile: false },
];

const SORTABLE_KEYS: SortKey[] = ["designation", "depth", "weightPerM", "area", "Ixx", "Zxx"];

export default function IS808Client({ route }: { route: RouteData }) {
  const [search, setSearch]         = useState("");
  const [activeCategories, setActiveCategories] = useState<Set<SectionCategory>>(new Set(ALL_CATEGORIES));
  const [sortKey, setSortKey]       = useState<SortKey>("designation");
  const [sortDir, setSortDir]       = useState<SortDir>("asc");
  const [expanded, setExpanded]     = useState<string | null>(null);
  const [showAllCols, setShowAllCols] = useState(false);
  const tableRef = useRef<HTMLDivElement>(null);

  // ── Filter logic ──
  const toggleCategory = useCallback((cat: SectionCategory) => {
    setActiveCategories(prev => {
      const next = new Set(prev);
      if (next.has(cat)) {
        if (next.size > 1) next.delete(cat);  // at least 1 must remain
      } else {
        next.add(cat);
      }
      return next;
    });
  }, []);

  const selectOnly = useCallback((cat: SectionCategory) => {
    setActiveCategories(new Set([cat]));
  }, []);

  const selectAll = useCallback(() => {
    setActiveCategories(new Set(ALL_CATEGORIES));
  }, []);

  // ── Sort logic ──
  const handleSort = useCallback((key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => d === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }, [sortKey]);

  // ── Filtered + Sorted data ──
  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    let results = ALL_SECTIONS.filter(s =>
      activeCategories.has(s.category) &&
      (q === "" ||
       s.designation.toLowerCase().includes(q) ||
       s.category.toLowerCase().includes(q) ||
       CATEGORY_INFO[s.category].fullName.toLowerCase().includes(q) ||
       CATEGORY_INFO[s.category].shape.toLowerCase().includes(q) ||
       String(s.depth).includes(q) ||
       String(s.weightPerM).includes(q))
    );

    results.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "designation") {
        // Sort by category then depth
        cmp = a.category.localeCompare(b.category) || a.depth - b.depth;
      } else {
        cmp = (a[sortKey] as number) - (b[sortKey] as number);
      }
      return sortDir === "desc" ? -cmp : cmp;
    });

    return results;
  }, [search, activeCategories, sortKey, sortDir]);

  // ── Stats ──
  const stats = useMemo(() => ({
    total: filtered.length,
    categories: new Set(filtered.map(s => s.category)).size,
    minWeight: filtered.length ? Math.min(...filtered.map(s => s.weightPerM)) : 0,
    maxWeight: filtered.length ? Math.max(...filtered.map(s => s.weightPerM)) : 0,
  }), [filtered]);

  // ── Mobile card expand ──
  const toggleExpand = useCallback((id: string) => {
    setExpanded(prev => prev === id ? null : id);
  }, []);

  const visibleCols = showAllCols ? COLUMNS : COLUMNS.filter(c => c.mobile);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-5">{route.subtitle}</p>

      {/* ── Search Bar ── */}
      <div className="relative mb-4">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search sections... e.g. ISMB 250, channel, 300"
          className="w-full pl-10 pr-4 py-3 rounded-xl outline-none text-[14px]"
          style={{ background: "#0f172a", color: "#f1f5f9", border: "1.5px solid #334155", fontFamily: "'JetBrains Mono', monospace" }}
        />
        {search && (
          <button onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center"
            style={{ background: "#1e293b", color: "#94a3b8", fontSize: 14 }}>✕</button>
        )}
      </div>

      {/* ── Category Filter Pills ── */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button onClick={selectAll}
          className="px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all"
          style={{
            background: activeCategories.size === ALL_CATEGORIES.length ? "rgba(249,115,22,0.15)" : "#0f172a",
            color: activeCategories.size === ALL_CATEGORIES.length ? "#f97316" : "#64748b",
            border: `1.5px solid ${activeCategories.size === ALL_CATEGORIES.length ? "#f97316" : "#1e293b"}`,
          }}>
          All ({ALL_SECTIONS.length})
        </button>
        {ALL_CATEGORIES.map(cat => {
          const info = CATEGORY_INFO[cat];
          const count = ALL_SECTIONS.filter(s => s.category === cat).length;
          const isActive = activeCategories.has(cat);
          return (
            <button key={cat} onClick={() => toggleCategory(cat)} onDoubleClick={() => selectOnly(cat)}
              className="px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all"
              style={{
                background: isActive ? `${info.color}18` : "#0f172a",
                color: isActive ? info.color : "#475569",
                border: `1.5px solid ${isActive ? info.color : "#1e293b"}`,
              }}>
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* ── Result Stats Bar ── */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-3">
          <span style={{ color: "#94a3b8", fontSize: 12 }}>
            <span style={{ color: "#f97316", fontWeight: 700, fontFamily: "monospace" }}>{stats.total}</span> sections found
          </span>
          {filtered.length > 0 && (
            <span style={{ color: "#475569", fontSize: 11, fontFamily: "monospace" }}>
              {stats.minWeight}–{stats.maxWeight} kg/m
            </span>
          )}
        </div>
        <button onClick={() => setShowAllCols(!showAllCols)}
          className="text-[11px] font-semibold px-2 py-1 rounded"
          style={{ color: "#38bdf8", background: "rgba(56,189,248,0.08)" }}>
          {showAllCols ? "◂ Less columns" : "More columns ▸"}
        </button>
      </div>

      {/* ── Table ── */}
      <div ref={tableRef} className="rounded-xl overflow-hidden" style={{ border: "1px solid #1e293b" }}>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse" style={{ minWidth: showAllCols ? 900 : 400 }}>
            <thead>
              <tr style={{ background: "#0c1222" }}>
                {visibleCols.map(col => {
                  const isSortable = SORTABLE_KEYS.includes(col.key as SortKey);
                  const isActive = sortKey === col.key;
                  return (
                    <th key={col.key}
                      onClick={() => isSortable && handleSort(col.key as SortKey)}
                      className={`px-3 py-2.5 text-left ${isSortable ? "cursor-pointer select-none" : ""}`}
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: isActive ? "#f97316" : "#64748b",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        borderBottom: "1.5px solid #1e293b",
                        whiteSpace: "nowrap",
                      }}>
                      {col.label}
                      {col.unit && <span style={{ color: "#334155", fontWeight: 400, marginLeft: 3 }}>{col.unit}</span>}
                      {isActive && (
                        <span style={{ marginLeft: 4, fontSize: 10 }}>
                          {sortDir === "asc" ? "↑" : "↓"}
                        </span>
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={visibleCols.length} className="px-5 py-10 text-center">
                    <p style={{ color: "#475569", fontSize: 14 }}>No sections found</p>
                    <p style={{ color: "#334155", fontSize: 12, marginTop: 4 }}>Try a different search or filter</p>
                  </td>
                </tr>
              ) : (
                filtered.map((s, idx) => {
                  const info = CATEGORY_INFO[s.category];
                  const isExp = expanded === s.id;
                  const isNewCategory = idx === 0 || filtered[idx - 1].category !== s.category;

                  return (
                    <React.Fragment key={s.id}>
                      {/* Category separator row */}
                      {isNewCategory && (
                        <tr>
                          <td colSpan={visibleCols.length}
                            className="px-3 py-2"
                            style={{ background: `${info.color}08`, borderBottom: "1px solid #1e293b" }}>
                            <span style={{ color: info.color, fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                              {info.label} — {info.fullName}
                            </span>
                          </td>
                        </tr>
                      )}

                      {/* Data row */}
                      <tr
                        onClick={() => toggleExpand(s.id)}
                        className="cursor-pointer transition-colors"
                        style={{
                          background: isExp ? "rgba(249,115,22,0.04)" : idx % 2 === 0 ? "#0f172a" : "#111827",
                          borderBottom: "1px solid #1e293b",
                        }}
                        onMouseEnter={e => (e.currentTarget.style.background = "rgba(249,115,22,0.06)")}
                        onMouseLeave={e => (e.currentTarget.style.background = isExp ? "rgba(249,115,22,0.04)" : idx % 2 === 0 ? "#0f172a" : "#111827")}
                      >
                        {visibleCols.map(col => {
                          const val = s[col.key as keyof SteelSection];
                          const isDesig = col.key === "designation";
                          const isWeight = col.key === "weightPerM";
                          return (
                            <td key={col.key}
                              className="px-3 py-2.5"
                              style={{
                                fontSize: 13,
                                fontFamily: "monospace",
                                fontWeight: isDesig ? 700 : 500,
                                color: isDesig ? info.color : isWeight ? "#f1f5f9" : "#94a3b8",
                                whiteSpace: "nowrap",
                              }}>
                              {isDesig && (
                                <span className="inline-block w-2 h-2 rounded-full mr-2 flex-shrink-0"
                                  style={{ background: info.color, verticalAlign: "middle" }} />
                              )}
                              {typeof val === "number" ? val.toLocaleString() : val}
                            </td>
                          );
                        })}
                      </tr>

                      {/* ── Expanded Detail Card (mobile-friendly) ── */}
                      {isExp && (
                        <tr>
                          <td colSpan={visibleCols.length} style={{ background: "#0a0f1a", padding: 0 }}>
                            <div className="p-4" style={{ borderBottom: `2px solid ${info.color}30` }}>
                              <div className="flex items-center gap-2 mb-3">
                                <span className="w-2.5 h-2.5 rounded-full" style={{ background: info.color }} />
                                <span style={{ color: info.color, fontWeight: 800, fontSize: 15 }}>{s.designation}</span>
                                <span style={{ color: "#475569", fontSize: 11 }}>— {info.fullName}</span>
                              </div>

                              <div className="grid grid-cols-2 gap-x-6 gap-y-3" style={{ maxWidth: 500 }}>
                                {/* Dimensions */}
                                <div>
                                  <p style={{ color: "#475569", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>Dimensions</p>
                                  <div className="space-y-1">
                                    {[
                                      ["Depth", `${s.depth} mm`],
                                      ["Flange Width", `${s.flangeWidth} mm`],
                                      ["Web Thickness", `${s.webThickness} mm`],
                                      ["Flange Thickness", `${s.flangeThickness} mm`],
                                    ].map(([lbl, val]) => (
                                      <div key={lbl} className="flex justify-between">
                                        <span style={{ color: "#64748b", fontSize: 12 }}>{lbl}</span>
                                        <span style={{ color: "#e2e8f0", fontSize: 12, fontFamily: "monospace", fontWeight: 600 }}>{val}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Properties */}
                                <div>
                                  <p style={{ color: "#475569", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>Properties</p>
                                  <div className="space-y-1">
                                    {[
                                      ["Weight", `${s.weightPerM} kg/m`],
                                      ["Area", `${s.area} cm²`],
                                      ["Ixx", `${s.Ixx.toLocaleString()} cm⁴`],
                                      ["Iyy", `${s.Iyy.toLocaleString()} cm⁴`],
                                      ["Zxx", `${s.Zxx.toLocaleString()} cm³`],
                                      ["Zyy", `${s.Zyy.toLocaleString()} cm³`],
                                      ["rxx", `${s.rxx} cm`],
                                      ["ryy", `${s.ryy} cm`],
                                    ].map(([lbl, val]) => (
                                      <div key={lbl} className="flex justify-between">
                                        <span style={{ color: "#64748b", fontSize: 12 }}>{lbl}</span>
                                        <span style={{ color: "#e2e8f0", fontSize: 12, fontFamily: "monospace", fontWeight: 600 }}>{val}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>

                              {/* Quick weight calc */}
                              <div className="mt-4 pt-3 grid grid-cols-3 gap-3" style={{ borderTop: "1px solid #1e293b" }}>
                                {[
                                  ["1m Weight", `${s.weightPerM.toFixed(1)} kg`],
                                  ["6m Weight", `${(s.weightPerM * 6).toFixed(1)} kg`],
                                  ["12m Weight", `${(s.weightPerM * 12).toFixed(1)} kg`],
                                ].map(([lbl, val]) => (
                                  <div key={lbl}>
                                    <p style={{ color: "#475569", fontSize: 9, textTransform: "uppercase" }}>{lbl}</p>
                                    <p style={{ color: "#f97316", fontSize: 16, fontFamily: "monospace", fontWeight: 800 }}>{val}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Legend ── */}
      <div className="mt-4 p-4 rounded-xl" style={{ background: "#0c1222", border: "1px solid #1e293b" }}>
        <p style={{ color: "#475569", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Section Types</p>
        <div className="grid grid-cols-2 gap-2">
          {ALL_CATEGORIES.map(cat => {
            const info = CATEGORY_INFO[cat];
            return (
              <div key={cat} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: info.color }} />
                <span style={{ color: "#94a3b8", fontSize: 11 }}><span style={{ fontWeight: 700 }}>{info.label}</span> — {info.shape}</span>
              </div>
            );
          })}
        </div>
        <p style={{ color: "#334155", fontSize: 10, marginTop: 8 }}>
          Tap any row to see full properties. Double-tap a category pill to show only that type.
        </p>
      </div>

      <AD position="Below IS808 Table" size="incontent" />

      {/* ── SEO Content ── */}
      <div className="mt-6 rounded-xl p-5" style={{ background: "#111827", border: "1px solid #1e293b" }}>
        <div style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.9 }}>
          <h2 className="text-slate-200 text-[16px] font-bold mb-3">What is IS 808?</h2>
          <p className="mb-3">
            IS 808 is the Bureau of Indian Standards (BIS) specification for <strong className="text-slate-200">hot rolled steel beam, column, channel, and angle sections</strong>.
            The latest revision is IS 808:2021 (superseding IS 808:1989). It defines the standard dimensions, mass per metre, cross-sectional area,
            moment of inertia, section modulus, and radius of gyration for every structural steel section manufactured and used in India.
          </p>

          <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">Section Types Covered</h3>
          <p className="mb-2"><strong className="text-orange-500">ISMB</strong> — Indian Standard Medium Weight Beam (I-shaped, 100–600mm depth). The most common structural beam for buildings, bridges, and industrial structures.</p>
          <p className="mb-2"><strong className="text-sky-400">ISLB</strong> — Indian Standard Light Weight Beam (I-shaped, lighter than ISMB). Used where a lighter section can carry the required load.</p>
          <p className="mb-2"><strong className="text-purple-400">ISWB</strong> — Indian Standard Wide Flange Beam. Has wider flanges than ISMB, providing better lateral stability.</p>
          <p className="mb-2"><strong className="text-pink-400">ISHB</strong> — Indian Standard Heavy Weight Beam (H-shaped). Designed for columns where equal flanges improve axial load capacity.</p>
          <p className="mb-2"><strong className="text-green-400">ISMC</strong> — Indian Standard Medium Weight Channel (C-shaped, 75–400mm depth). The workhorse for purlins, bracings, and light framing.</p>
          <p className="mb-2"><strong className="text-yellow-400">ISLC</strong> — Indian Standard Light Weight Channel. Lighter alternative to ISMC for secondary members.</p>
          <p className="mb-2"><strong className="text-orange-400">ISA</strong> — Indian Standard Equal Angle (L-shaped, 20×20 to 200×200mm). Used for bracings, trusses, and connections.</p>

          <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">Key Properties Explained</h3>
          <p className="mb-2"><strong className="text-slate-200">Ixx & Iyy</strong> — Moment of Inertia about major (xx) and minor (yy) axis. Higher Ixx = stiffer beam in bending.</p>
          <p className="mb-2"><strong className="text-slate-200">Zxx & Zyy</strong> — Section Modulus. Used directly in beam design: bending capacity = Zxx × yield stress.</p>
          <p className="mb-2"><strong className="text-slate-200">rxx & ryy</strong> — Radius of Gyration. Used for column design — slenderness ratio = effective length / r.</p>
        </div>
      </div>

      <FAQ items={[
        { q: "What is the difference between IS 808:1989 and IS 808:2021?", a: "IS 808:2021 is the fourth revision. It updated some section properties and added a few new sections. For most practical sizes (ISMB, ISMC), the dimensions and weights remain the same. This table includes all standard sizes from both editions." },
        { q: "Which section should I use — ISMB or ISWB?", a: "ISMB is the default choice for most beam applications. ISWB has wider flanges, making it better for longer unbraced spans where lateral-torsional buckling is a concern. ISWB is also preferred when you need higher minor-axis resistance." },
        { q: "How do I calculate the weight of a steel section?", a: "Simply multiply the weight per metre (kg/m) from this table by the length of your cut piece in metres. For example, ISMB 250 at 6 metres = 37.3 × 6 = 223.8 kg." },
        { q: "What steel grade are IS 808 sections made of?", a: "IS 808 sections in India are typically manufactured from IS 2062 Grade E250 steel by producers like SAIL, JSW Steel, and Tata Steel. The IS 808 standard specifies dimensions and properties, not the material grade." },
        { q: "Why is there no ISMB 500 in some older references?", a: "Older IS 808:1989 tables sometimes stopped at ISMB 600. All sizes from ISMB 100 to ISMB 600 are standard. Some mills may not stock every size, but they are all defined in the standard." },
        { q: "What is the heaviest IS 808 section available?", a: "ISWB 600 at 133.7 kg/m is among the heaviest standard sections. ISMB 600 at 122.6 kg/m is the heaviest medium beam. For even heavier sections, custom built-up sections or imported wide-flange beams are used." },
      ]} />
    </div>
  );
}