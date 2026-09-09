"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MATERIALS, ROUTES, RouteData } from "../lib/data";
import metalRates from "../lib/metalRates.json";
import ShareActions,{ShareData, CalcInput} from "./sahresbuttons";
import SaveButton from "./SaveButton";

interface ResultProps {
  weight: number;
  pieces: number;
  material: string;
  calcType?: string;
  category?: string;
  inputs?: CalcInput[];
}
export const AD = ({ position, size = "banner" }: { position: string; size?: "banner" | "sidebar" | "leaderboard" | "incontent" }) => {
  const adRef = useRef<HTMLDivElement>(null);
  const isHorizontal = size === "banner" || size === "leaderboard";
  const placementId = isHorizontal ? process.env.NEXT_PUBLIC_ADSTERRA_HORIZONTAL_ID
   : process.env.NEXT_PUBLIC_ADSTERRA_SQUARE_ID;
  const width = isHorizontal ? 728 : 300;
  const height = isHorizontal ? 90 : 250;

  useEffect(() => {
    // ── FIX: Guard against undefined placementId ──
    if (!placementId) return;
    if (adRef.current && !adRef.current.firstChild) {
      const confScript = document.createElement('script');
      confScript.type = 'text/javascript';
      confScript.innerHTML = `
        atOptions = {
          'key' : '${placementId}',
          'format' : 'iframe',
          'height' : ${height},
          'width' : ${width},
          'params' : {}
        };
      `;

      const invokeScript = document.createElement('script');
      invokeScript.type = 'text/javascript';
      invokeScript.async = true;
      invokeScript.src = `//www.highperformanceformat.com/${placementId}/invoke.js`;

      adRef.current.appendChild(confScript);
      adRef.current.appendChild(invokeScript);
    }
  }, [placementId, width, height]);

  return (
    <div 
      className="w-full rounded-lg flex items-center justify-center my-4 overflow-hidden"
      style={{ minHeight: height }}
    >
      <div ref={adRef} className="flex items-center justify-center w-full" />
    </div>
  );
};

export const Input = ({ label, unit, value, onChange, info, error, errorMessage }: { label: string; unit?: string; value: string; onChange: (v: string) => void; info?: string; error?: boolean; errorMessage?: string }) => (
  <div className="flex flex-col gap-1">
    <label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
      {label}{info && <span style={{ color: "#64748b", fontWeight: 400, textTransform: "none", marginLeft: 5, fontSize: 10 }}>({info})</span>}
    </label>
    <div className="flex items-center rounded-lg overflow-hidden" style={{ border: `1.5px solid ${error ? "#ef4444" : "#334155"}`, background: "#0f172a" }}>
      <input type="number" value={value} onChange={e => onChange(e.target.value)} min={0} step="any"
        className="flex-1 px-3 py-2.5 outline-none" style={{ background: "transparent", color: "#f1f5f9", fontSize: 16, fontFamily: "'JetBrains Mono',monospace", border: "none", width: "100%" }} />
      {unit && <span className="px-3 py-2.5 flex-shrink-0" style={{ background: "#1e293b", color: "#f97316", fontSize: 12, fontWeight: 700, fontFamily: "monospace", borderLeft: "1.5px solid #334155" }}>{unit}</span>}
    </div>
    {error && errorMessage && (
      <p style={{ color: "#ef4444", fontSize: 11, marginTop: 2, fontWeight: 500 }}>{errorMessage}</p>
    )}
  </div>
);

export const Select = ({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: any[] }) => (
  <div className="flex flex-col gap-1">
    <label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>{label}</label>
    <select value={value} onChange={e => onChange(e.target.value)} className="px-3 py-2.5 rounded-lg outline-none cursor-pointer"
      style={{ background: "#0f172a", color: "#f1f5f9", fontSize: 14, border: "1.5px solid #334155" }}>
      {options.map(o => <option key={typeof o === "string" ? o : o.value} value={typeof o === "string" ? o : o.value}>{typeof o === "string" ? o : o.label}</option>)}
    </select>
  </div>
);


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  RESULT — FIXED: Cost rate now matches on calcType, not material
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Result = ({ weight, pieces, material, calcType, category, inputs }: ResultProps) => {
  if (!weight || weight <= 0 || isNaN(weight)) {
    return null;
  }
 
  const total = weight * (pieces || 1);
  const ratesObj = metalRates.rates as { [key: string]: number };

  // ── FIX: Match rate using calcType (not material name) ──
  let rateKey = "ms_plate"; // default fallback
  const typeLower = (calcType || "").toLowerCase();
  const matLower = material.toLowerCase();

  // Check if GI material is selected — GI has its own rate
  if (matLower.includes("gi") || matLower.includes("galvanized")) {
    rateKey = "gi_pipe";
  } else if (typeLower.includes("pipe") || typeLower.includes("tube") || typeLower.includes("hollow")) {
    rateKey = "ms_pipe";
  } else if (typeLower.includes("plate") || typeLower.includes("sheet") || typeLower.includes("circle")) {
    rateKey = "ms_plate";
  } else if (typeLower.includes("round") || typeLower.includes("tmt") || typeLower.includes("shaft")) {
    rateKey = "ms_round_bar";
  } else if (typeLower.includes("flat") || typeLower.includes("patti")) {
    rateKey = "ms_flat_bar";
  } else if (typeLower.includes("angle") || typeLower.includes("isa")) {
    rateKey = "ms_angle";
  } else if (typeLower.includes("channel") || typeLower.includes("ismc")) {
    rateKey = "channel";
  } else if (typeLower.includes("beam") || typeLower.includes("ismb")) {
    rateKey = "i_beam";
  } else if (typeLower.includes("bolt") || typeLower.includes("nut") || typeLower.includes("fastener")) {
    rateKey = "ms_round_bar";
  } else if (typeLower.includes("square")) {
    rateKey = "ms_round_bar";
  }

  const ppkg = ratesObj[rateKey] || 65;
  const density = MATERIALS[material]?.density || 7850;
  const totalCost = total * ppkg;
 
  const fmt = (w: number) =>
    w < 0.01
      ? `${(w * 1000).toFixed(2)} gm`
      : w < 1
      ? `${(w * 1000).toFixed(1)} gm`
      : `${w.toFixed(3)} kg`;

  // ── Check if GI is selected — show note about zinc coating ──
  const isGI = matLower.includes("gi") || matLower.includes("galvanized");
 
  const shareData: ShareData = {
    calcType:   calcType   || "Weight Calculator",
    category:   category   || "General",
    material,
    inputs:     inputs     || [],
    unitWeight: weight,
    pieces:     pieces || 1,
    totalWeight: total,
    density,
    costPerKg:  ppkg,
    totalCost,
  };
 
  return (
    <>
      <div
        className="mt-5 rounded-xl overflow-hidden"
        style={{
          border: "1.5px solid #f97316",
          background: "linear-gradient(135deg,#1a0f00 0%,#0f172a 50%)",
        }}
      >
        <div
          className="px-5 py-2.5 flex items-center gap-2"
          style={{
            background: "rgba(249,115,22,0.1)",
            borderBottom: "1px solid rgba(249,115,22,0.2)",
          }}
        >
          <span>⚖️</span>
          <span
            style={{
              color: "#f97316",
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Calculation Result
          </span>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p style={{ color: "#64748b", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>
                Unit Weight
              </p>
              <p style={{ color: "#f1f5f9", fontSize: 26, fontWeight: 800, fontFamily: "monospace", lineHeight: 1 }}>
                {fmt(weight)}
              </p>
            </div>
            {pieces > 1 && (
              <div>
                <p style={{ color: "#64748b", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>
                  Total ({pieces} pcs)
                </p>
                <p style={{ color: "#f97316", fontSize: 26, fontWeight: 800, fontFamily: "monospace", lineHeight: 1 }}>
                  {fmt(total)}
                </p>
              </div>
            )}
          </div>

          {/* ── GI Note ── */}
          {isGI && (
            <p style={{ color: "#facc15", fontSize: 11, marginTop: 8, padding: "6px 10px", background: "rgba(250,204,21,0.08)", borderRadius: 6, border: "1px solid rgba(250,204,21,0.15)" }}>
              ⚠️ GI weight shown is base MS weight. Zinc coating adds approx. 2–5% to actual weight.
            </p>
          )}

          <div className="mt-4 pt-4 grid grid-cols-3 gap-3" style={{ borderTop: "1px solid #1e293b" }}>
            <div>
              <p style={{ color: "#475569", fontSize: 9, textTransform: "uppercase" }}>Material</p>
              <p style={{ color: "#94a3b8", fontSize: 11, fontWeight: 600 }}>
                {material.split(" (")[0]}
              </p>
            </div>
            <div>
              <p style={{ color: "#475569", fontSize: 9, textTransform: "uppercase" }}>Est. Cost</p>
              <p style={{ color: "#4ade80", fontSize: 14, fontFamily: "monospace", fontWeight: 600 }}>
                ₹{totalCost.toFixed(2)}
              </p>
            </div>
            <div>
              <p style={{ color: "#475569", fontSize: 9, textTransform: "uppercase" }}>Density</p>
              <p style={{ color: "#94a3b8", fontSize: 12, fontFamily: "monospace", fontWeight: 600 }}>
                {density || "—"}
              </p>
            </div>
          </div>
        </div>
      </div>
 
      {shareData && <ShareActions data={shareData} />}

      <SaveButton
        calcType={shareData.calcType || "Weight Calculator"}
        category={shareData.category || "General"}
        material={material}
        inputs={shareData.inputs || []}
        unitWeight={weight}
        pieces={pieces || 1}
        totalWeight={total}
        density={density}
        costPerKg={ppkg}
        totalCost={totalCost}
      />
    </>
  );
};
 

export const Formula = ({ title, formula, vars }: { title: string; formula: string; vars?: { s: string; d: string }[] }) => (
  <div className="mt-4 rounded-lg p-4" style={{ background: "#0c1222", border: "1px solid #1e293b" }}>
    <p style={{ color: "#64748b", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>📐 {title}</p>
    <p style={{ color: "#38bdf8", fontFamily: "monospace", fontSize: 14, fontWeight: 600 }}>{formula}</p>
    {vars && <p style={{ color: "#475569", fontSize: 10, lineHeight: 1.8, marginTop: 6 }}>{vars.map((v, i) => <span key={i}><span style={{ color: "#94a3b8" }}>{v.s}</span> = {v.d}{i < vars.length - 1 ? "  ·  " : ""}</span>)}</p>}
  </div>
);

export const Breadcrumb = ({ page }: { page: RouteData }) => (
  <div className="flex items-center gap-2 mb-4 flex-wrap" style={{ fontSize: 12 }}>
    <Link href="/" className="cursor-pointer" style={{ color: "#f97316" }}>Home</Link>
    <span style={{ color: "#334155" }}>›</span>
    <span style={{ color: "#94a3b8" }}>{page.h1 || page.label}</span>
  </div>
);


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  RELATED CALCS — FIXED: Context-aware related pages
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const RELATED_MAP: Record<string, string[]> = {
  pipe:           ["pipechart", "hollowsection", "plate", "flatbar"],
  plate:          ["circleplate", "flatbar", "pipe", "bar"],
  bar:            ["tmt", "squarebar", "flatbar", "pipe"],
  flatbar:        ["plate", "squarebar", "bar", "pipe"],
  angle:          ["channel", "beam", "is808", "flatbar"],
  bolt:           ["pipe", "flatbar", "angle", "bar"],
  channel:        ["beam", "angle", "is808", "pipe"],
  beam:           ["channel", "angle", "is808", "plate"],
  density:        ["pipe", "plate", "bar", "flatbar"],
  is808:          ["beam", "channel", "angle", "density"],
  tmt:            ["bar", "squarebar", "pipe", "angle"],
  squarebar:      ["bar", "flatbar", "tmt", "pipe"],
  pipechart:      ["pipe", "hollowsection", "plate", "beam"],
  circleplate:    ["plate", "pipe", "flatbar", "bar"],
  hollowsection:  ["pipe", "pipechart", "plate", "channel"],
};

export const RelatedCalcs = ({ currentId }: { currentId: string }) => {
  const relatedIds = RELATED_MAP[currentId] || [];
  const related = relatedIds
    .map(id => ROUTES.find(r => r.id === id))
    .filter((r): r is RouteData => r !== undefined)
    .slice(0, 4);

  // Fallback: if no mapping, use old logic
  const finalRelated = related.length > 0
    ? related
    : ROUTES.filter(r => r.id !== currentId && r.id !== "home").slice(0, 4);

  return (
    <div className="mt-6 rounded-xl p-5" style={{ background: "#111827", border: "1px solid #1e293b" }}>
      <h3 style={{ color: "#f97316", fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Related Calculators</h3>
      <div className="grid grid-cols-2 gap-3">
        {finalRelated.map(r => (
          <Link href={`/${r.path}`} key={r.id} className="p-3 rounded-lg cursor-pointer transition-all group hover:border-orange-500" style={{ background: "#0a0f1a", border: "1px solid #1e293b" }}>
            <span style={{ fontSize: 18 }}>{r.icon}</span>
            <p style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600, marginTop: 4 }}>{r.label}</p>
            <p style={{ color: "#475569", fontSize: 10, marginTop: 2 }}>/{r.path}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export const FAQ = ({ items }: { items: { q: string; a: string }[] }) => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="mt-6 rounded-xl overflow-hidden" style={{ border: "1px solid #1e293b" }}>
      <div className="px-5 py-3" style={{ background: "#0f172a", borderBottom: "1px solid #1e293b" }}>
        <h3 style={{ color: "#f97316", fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.08em" }}>❓ Frequently Asked Questions</h3>
      </div>
      {items.map((item, i) => (
        <div key={i} style={{ borderBottom: "1px solid #1e293b" }}>
          <div onClick={() => setOpen(open === i ? null : i)} className="px-5 py-3 cursor-pointer flex items-center justify-between" style={{ background: open === i ? "rgba(249,115,22,0.05)" : "transparent" }}>
            <h4 style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600, flex: 1 }}>{item.q}</h4>
            <span style={{ color: "#f97316", fontSize: 18, transform: open === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
          </div>
          {open === i && <div className="px-5 pb-4 mt-2" style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.8 }}>{item.a}</div>}
        </div>
      ))}
    </div>
  );
};

export const SEOBlock = ({ children }: { children: React.ReactNode }) => (
  <div className="mt-6 rounded-xl p-5" style={{ background: "#111827", border: "1px solid #1e293b" }}>
    <div style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.9 }}>{children}</div>
  </div>
);