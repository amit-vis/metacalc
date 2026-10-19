"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MATERIALS, ROUTES, RouteData, getRateKey } from "../lib/data";
import metalRates from "../lib/metalRates.json";
import ShareActions, { ShareData, CalcInput } from "./sahresbuttons";
import SaveButton from "./SaveButton";

interface ResultProps {
  weight: number;
  pieces: number;
  material: string;
  calcType?: string;
  category?: string;
  inputs?: CalcInput[];
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  AD — Adsterra iframe units
//  FIX: Adsterra reads the global `atOptions` when invoke.js runs. With several
//  units on one page (header, sidebar ×2, in-content ×2) the async scripts raced
//  and could pick up another unit's size. Units are now loaded one at a time.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
let adQueue: Promise<void> = Promise.resolve();

function loadAdUnit(container: HTMLDivElement, key: string, width: number, height: number) {
  adQueue = adQueue.then(() => new Promise<void>((resolve) => {
    if (!container.isConnected || container.firstChild) return resolve();
    (window as unknown as { atOptions: object }).atOptions = {
      key, format: "iframe", height, width, params: {},
    };
    const invoke = document.createElement("script");
    invoke.src = `https://www.highperformanceformat.com/${key}/invoke.js`;
    const done = () => resolve();
    invoke.onload = done;
    invoke.onerror = done;
    setTimeout(done, 4000); // never block the queue
    container.appendChild(invoke);
  }));
}

// export const AD = ({ position, size = "banner" }: { position: string; size?: "banner" | "sidebar" | "leaderboard" | "incontent" }) => {
//   const adRef = useRef<HTMLDivElement>(null);
//   const isHorizontal = size === "banner" || size === "leaderboard";
//   const placementId = isHorizontal
//     ? process.env.NEXT_PUBLIC_ADSTERRA_HORIZONTAL_ID
//     : process.env.NEXT_PUBLIC_ADSTERRA_SQUARE_ID;
//   const width = isHorizontal ? 728 : 300;
//   const height = isHorizontal ? 90 : 250;

//   useEffect(() => {
//     if (!placementId || !adRef.current) return;
//     loadAdUnit(adRef.current, placementId, width, height);
//   }, [placementId, width, height]);

//   // FIX: no ad key configured → don't reserve an empty 90/250px block
//   if (!placementId) return null;

//   return (
//     <div
//       className="w-full rounded-lg flex items-center justify-center my-4 overflow-hidden"
//       style={{ minHeight: height }}
//       data-ad-position={position}
//       aria-label="Advertisement"
//     >
//       <div ref={adRef} className="flex items-center justify-center w-full" />
//     </div>
//   );
// };

export const Input = ({ label, unit, value, onChange, info, error, errorMessage }: { label: string; unit?: string; value: string; onChange: (v: string) => void; info?: string; error?: boolean; errorMessage?: string }) => {
  const id = `in-${label.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
        {label}{info && <span style={{ color: "#64748b", fontWeight: 400, textTransform: "none", marginLeft: 5, fontSize: 10 }}>({info})</span>}
      </label>
      <div className="flex items-center rounded-lg overflow-hidden" style={{ border: `1.5px solid ${error ? "#ef4444" : "#334155"}`, background: "#0f172a" }}>
        <input id={id} type="number" inputMode="decimal" value={value} onChange={e => onChange(e.target.value)} min={0} step="any"
          aria-invalid={error || undefined}
          className="flex-1 px-3 py-2.5 outline-none" style={{ background: "transparent", color: "#f1f5f9", fontSize: 16, fontFamily: "'JetBrains Mono',monospace", border: "none", width: "100%" }} />
        {unit && <span className="px-3 py-2.5 flex-shrink-0" style={{ background: "#1e293b", color: "#f97316", fontSize: 12, fontWeight: 700, fontFamily: "monospace", borderLeft: "1.5px solid #334155" }}>{unit}</span>}
      </div>
      {error && errorMessage && (
        <p style={{ color: "#ef4444", fontSize: 11, marginTop: 2, fontWeight: 500 }}>{errorMessage}</p>
      )}
    </div>
  );
};

type Option = string | { value: string; label: string };
export const Select = ({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: Option[] }) => (
  <div className="flex flex-col gap-1">
    <label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
      {label}
      <select value={value} onChange={e => onChange(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-lg outline-none cursor-pointer normal-case tracking-normal font-normal"
        style={{ background: "#0f172a", color: "#f1f5f9", fontSize: 14, border: "1.5px solid #334155" }}>
        {options.map(o => {
          const v = typeof o === "string" ? o : o.value;
          const l = typeof o === "string" ? o : o.label;
          return <option key={v} value={v}>{l}</option>;
        })}
      </select>
    </label>
  </div>
);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  RESULT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const RATES = metalRates.rates as Record<string, number | null>;
const fmtINR = (n: number) => n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export const fmtWeight = (w: number) =>
  w < 0.01 ? `${(w * 1000).toFixed(2)} g`
  : w < 1 ? `${(w * 1000).toFixed(1)} g`
  : `${w.toFixed(3)} kg`;

export const Result = ({ weight, pieces, material, calcType, category, inputs }: ResultProps) => {
  if (!weight || weight <= 0 || !Number.isFinite(weight)) return null;

  const qty = pieces > 0 ? pieces : 1;
  const total = weight * qty;
  const rateKey = getRateKey(material, calcType);
  const ppkg = RATES[rateKey] ?? null;                       // null → rate not available
  const totalCost = ppkg != null ? total * ppkg : null;
  const density = MATERIALS[material]?.density ?? 7850;
  const isGI = /\b(gi|galvani[sz]ed)\b/i.test(material);

  const typeLabel = calcType || "Weight Calculator";
  const catLabel = category || "General";
  const shareData: ShareData = {
    calcType: typeLabel,
    category: catLabel,
    material,
    inputs: inputs || [],
    unitWeight: weight,
    pieces: qty,
    totalWeight: total,
    density,
    costPerKg: ppkg!,
    totalCost: totalCost!,
  };

  return (
    <>
      <div className="mt-5 rounded-xl overflow-hidden" aria-live="polite"
        style={{ border: "1.5px solid #f97316", background: "linear-gradient(135deg,#1a0f00 0%,#0f172a 50%)" }}>
        <div className="px-5 py-2.5 flex items-center gap-2"
          style={{ background: "rgba(249,115,22,0.1)", borderBottom: "1px solid rgba(249,115,22,0.2)" }}>
          <span aria-hidden>⚖️</span>
          <span style={{ color: "#f97316", fontWeight: 700, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            Calculation Result
          </span>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p style={{ color: "#64748b", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>Unit Weight</p>
              <p style={{ color: "#f1f5f9", fontSize: 26, fontWeight: 800, fontFamily: "monospace", lineHeight: 1 }}>{fmtWeight(weight)}</p>
            </div>
            {qty > 1 && (
              <div>
                <p style={{ color: "#64748b", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>Total ({qty} pcs)</p>
                <p style={{ color: "#f97316", fontSize: 26, fontWeight: 800, fontFamily: "monospace", lineHeight: 1 }}>{fmtWeight(total)}</p>
              </div>
            )}
          </div>

          {isGI && (
            <p style={{ color: "#facc15", fontSize: 11, marginTop: 8, padding: "6px 10px", background: "rgba(250,204,21,0.08)", borderRadius: 6, border: "1px solid rgba(250,204,21,0.15)" }}>
              ⚠️ GI weight shown is the bare steel weight. The zinc coating typically adds about 1–3% on IS 1239 pipes (more on thin sheets and tubes).
            </p>
          )}

          <div className="mt-4 pt-4 grid grid-cols-3 gap-3" style={{ borderTop: "1px solid #1e293b" }}>
            <div>
              <p style={{ color: "#475569", fontSize: 9, textTransform: "uppercase" }}>Material</p>
              <p style={{ color: "#94a3b8", fontSize: 11, fontWeight: 600 }}>{material.split(" (")[0]}</p>
            </div>
            <div>
              <p style={{ color: "#475569", fontSize: 9, textTransform: "uppercase" }}>Est. Cost</p>
              {totalCost != null ? (
                <>
                  <p style={{ color: "#4ade80", fontSize: 14, fontFamily: "monospace", fontWeight: 600 }}>₹{fmtINR(totalCost)}</p>
                  <p style={{ color: "#475569", fontSize: 9 }}>@ ₹{ppkg}/kg</p>
                </>
              ) : (
                <p style={{ color: "#64748b", fontSize: 11 }}>Rate not available</p>
              )}
            </div>
            <div>
              <p style={{ color: "#475569", fontSize: 9, textTransform: "uppercase" }}>Density</p>
              <p style={{ color: "#94a3b8", fontSize: 12, fontFamily: "monospace", fontWeight: 600 }}>{density.toLocaleString("en-IN")} kg/m³</p>
            </div>
          </div>
          {totalCost != null && (
            <p style={{ color: "#475569", fontSize: 10, marginTop: 10, lineHeight: 1.5 }}>
              Indicative market rate as of {fmtDate(metalRates.lastUpdated)}, excluding {metalRates.gstPercent}% GST and freight. Actual prices vary by city, brand and quantity.
            </p>
          )}
        </div>
      </div>

      <ShareActions data={shareData} />

      <SaveButton
        calcType={typeLabel}
        category={catLabel}
        material={material}
        inputs={shareData.inputs}
        unitWeight={weight}
        pieces={qty}
        totalWeight={total}
        density={density}
        costPerKg={ppkg!}
        totalCost={totalCost!}
      />
    </>
  );
};

export const Formula = ({ title, formula, vars }: { title: string; formula: string; vars?: { s: string; d: string }[] }) => (
  <div className="mt-4 rounded-lg p-4" style={{ background: "#0c1222", border: "1px solid #1e293b" }}>
    <p style={{ color: "#64748b", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>📐 {title}</p>
    <p style={{ color: "#38bdf8", fontFamily: "monospace", fontSize: 14, fontWeight: 600, overflowWrap: "anywhere" }}>{formula}</p>
    {vars && <p style={{ color: "#475569", fontSize: 10, lineHeight: 1.8, marginTop: 6 }}>{vars.map((v, i) => <span key={i}><span style={{ color: "#94a3b8" }}>{v.s}</span> = {v.d}{i < vars.length - 1 ? "  ·  " : ""}</span>)}</p>}
  </div>
);

// ── Breadcrumb (+ BreadcrumbList structured data) ──
const SITE_URL = "https://www.metacalc.in";
export const Breadcrumb = ({ page }: { page: RouteData }) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: page.h1 || page.label, item: `${SITE_URL}/${page.path}` },
    ],
  };
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-4 flex-wrap" style={{ fontSize: 12 }}>
      <Link href="/" style={{ color: "#f97316" }}>Home</Link>
      <span style={{ color: "#334155" }} aria-hidden>›</span>
      <span style={{ color: "#94a3b8" }} aria-current="page">{page.h1 || page.label}</span>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  RELATED CALCS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const RELATED_MAP: Record<string, string[]> = {
  pipe:           ["pipechart", "hollowsection", "plate", "flatbar"],
  plate:          ["circleplate", "flatbar", "pipe", "bar"],
  bar:            ["tmt", "squarebar", "flatbar", "pipe"],
  flatbar:        ["plate", "squarebar", "bar", "pipe"],
  angle:          ["channel", "beam", "is808", "flatbar"],
  bolt:           ["bar", "flatbar", "angle", "plate"],
  channel:        ["beam", "angle", "is808", "hollowsection"],
  beam:           ["channel", "angle", "is808", "plate"],
  density:        ["pipe", "plate", "bar", "flatbar"],
  is808:          ["beam", "channel", "angle", "density"],
  tmt:            ["bar", "squarebar", "pipe", "angle"],
  squarebar:      ["bar", "flatbar", "tmt", "hollowsection"],
  pipechart:      ["pipe", "hollowsection", "plate", "beam"],
  circleplate:    ["plate", "pipe", "flatbar", "bar"],
  hollowsection:  ["pipe", "pipechart", "squarebar", "channel"],
};

export const RelatedCalcs = ({ currentId }: { currentId: string }) => {
  const related = (RELATED_MAP[currentId] || [])
    .map(id => ROUTES.find(r => r.id === id))
    .filter((r): r is RouteData => r !== undefined)
    .slice(0, 4);
  const finalRelated = related.length > 0
    ? related
    : ROUTES.filter(r => r.id !== currentId && r.id !== "home").slice(0, 4);

  return (
    <div className="mt-6 rounded-xl p-5" style={{ background: "#111827", border: "1px solid #1e293b" }}>
      <h2 style={{ color: "#f97316", fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Related Calculators</h2>
      <div className="grid grid-cols-2 gap-3">
        {finalRelated.map(r => (
          <Link href={`/${r.path}`} key={r.id} className="p-3 rounded-lg transition-all hover:border-orange-500" style={{ background: "#0a0f1a", border: "1px solid #1e293b" }}>
            <span style={{ fontSize: 18 }} aria-hidden>{r.icon}</span>
            <p style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600, marginTop: 4 }}>{r.label}</p>
            <p style={{ color: "#475569", fontSize: 10, marginTop: 2 }}>/{r.path}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  FAQ
//  FIX: answers were only rendered when opened, so they were missing from the
//  page HTML (search engines and Ctrl+F couldn't see them). All answers are now
//  in the HTML and collapsed with the `hidden` attribute.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const FAQ = ({ items }: { items: { q: string; a: string }[] }) => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="mt-6 rounded-xl overflow-hidden" style={{ border: "1px solid #1e293b" }}>
      <div className="px-5 py-3" style={{ background: "#0f172a", borderBottom: "1px solid #1e293b" }}>
        <h2 style={{ color: "#f97316", fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.08em" }}>❓ Frequently Asked Questions</h2>
      </div>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} style={{ borderBottom: "1px solid #1e293b" }}>
            <h3 style={{ margin: 0 }}>
              <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`faq-a-${i}`}
                className="w-full text-left px-5 py-3 flex items-center justify-between gap-3"
                style={{ background: isOpen ? "rgba(249,115,22,0.05)" : "transparent", color: "#e2e8f0", fontSize: 13, fontWeight: 600 }}>
                <span style={{ flex: 1 }}>{item.q}</span>
                <span aria-hidden style={{ color: "#f97316", fontSize: 18, transform: isOpen ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
              </button>
            </h3>
            <div id={`faq-a-${i}`} hidden={!isOpen} className="px-5 pb-4 mt-2" style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.8 }}>{item.a}</div>
          </div>
        );
      })}
    </div>
  );
};

export const SEOBlock = ({ children }: { children: React.ReactNode }) => (
  <section className="mt-6 rounded-xl p-5" style={{ background: "#111827", border: "1px solid #1e293b" }}>
    <div style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.9 }}>{children}</div>
  </section>
);