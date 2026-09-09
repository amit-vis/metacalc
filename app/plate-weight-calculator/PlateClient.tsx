"use client";
import React, { useState, useMemo } from "react";
import { MATERIALS, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, AD, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";

export default function PlateClient({ route }: { route: RouteData }) {
  // ── NEW: Shape toggle ──
  const [shape, setShape] = useState<"rectangular" | "circular">("rectangular");
  
  // Rectangular inputs
  const [l, setL] = useState("1000"); 
  const [w, setW] = useState("500"); 
  const [t, setT] = useState("6");
  
  // Circular inputs
  const [dia, setDia] = useState("300");
  const [ct, setCt] = useState("6"); // circular thickness
  
  const [mat, setMat] = useState("Mild Steel (IS 2062)"); 
  const [pcs, setPcs] = useState("1");
  
  // Rectangular validation
  const lNum = parseFloat(l);
  const isLError = l !== "" && (isNaN(lNum) || lNum <= 0);
  const wNum = parseFloat(w);
  const isWError = w !== "" && (isNaN(wNum) || wNum <= 0);
  const tNum = parseFloat(t);
  const isTError = t !== "" && (isNaN(tNum) || tNum <= 0);

  // Circular validation
  const diaNum = parseFloat(dia);
  const isDiaError = dia !== "" && (isNaN(diaNum) || diaNum <= 0);
  const ctNum = parseFloat(ct);
  const isCtError = ct !== "" && (isNaN(ctNum) || ctNum <= 0);

  const pcsNum = parseInt(pcs);
  const isPcsError = pcs !== "" && (isNaN(pcsNum) || pcsNum <= 0);

  const weight = useMemo(() => { 
    const d = MATERIALS[mat]?.density || 7850;
    
    if (shape === "circular") {
      if (isDiaError || isCtError || isPcsError) return 0;
      // π/4 × D² × T × ρ (all in meters)
      const D = diaNum / 1000;
      const T = ctNum / 1000;
      return (Math.PI / 4) * D * D * T * d;
    }
    
    // Rectangular
    if (isLError || isWError || isTError || isPcsError) return 0;
    return (lNum / 1000) * (wNum / 1000) * (tNum / 1000) * d; 
  }, [shape, lNum, wNum, tNum, diaNum, ctNum, mat, isLError, isWError, isTError, isDiaError, isCtError, isPcsError]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>
      
      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        {/* ── Shape Toggle ── */}
        <div className="flex gap-2 mb-4">
          {[
            { k: "rectangular" as const, l: "▭ Rectangular Plate" },
            { k: "circular" as const, l: "⬤ Circle Plate" },
          ].map(s => (
            <button key={s.k} onClick={() => setShape(s.k)}
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              style={{
                background: shape === s.k ? "#f97316" : "#1e293b",
                color: shape === s.k ? "#000" : "#94a3b8",
                border: `1.5px solid ${shape === s.k ? "#f97316" : "#334155"}`
              }}>
              {s.l}
            </button>
          ))}
        </div>

        <Select label="Material" value={mat} onChange={setMat} options={Object.keys(MATERIALS)} />
        
        {shape === "rectangular" ? (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <Input label="Length" unit="mm" value={l} onChange={setL} error={isLError} errorMessage="Must be > 0" />
            <Input label="Width" unit="mm" value={w} onChange={setW} error={isWError} errorMessage="Must be > 0" />
            <Input label="Thickness" unit="mm" value={t} onChange={setT} error={isTError} errorMessage="Must be > 0" />
            <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Must be > 0" />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <Input label="Diameter" unit="mm" value={dia} onChange={setDia} error={isDiaError} errorMessage="Must be > 0" />
            <Input label="Thickness" unit="mm" value={ct} onChange={setCt} error={isCtError} errorMessage="Must be > 0" />
            <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Must be > 0" />
          </div>
        )}

        <Result weight={weight} pieces={pcsNum || 1} material={mat}
          calcType={shape === "circular" ? "Circle Plate" : "Plate / Sheet"}
          category="Flat Products"
          inputs={shape === "circular"
            ? [{ label: "Diameter", value: dia, unit: "mm" }, { label: "Thickness", value: ct, unit: "mm" }]
            : [{ label: "Length", value: l, unit: "mm" }, { label: "Width", value: w, unit: "mm" }, { label: "Thickness", value: t, unit: "mm" }]
          }
        />
        <Formula 
          title={shape === "circular" ? "Circle Plate Formula" : "Plate Weight Formula"} 
          formula={shape === "circular" ? "W = π/4 × D² × T × ρ" : "W = L × W × T × ρ"}
          vars={shape === "circular"
            ? [{s:"D",d:"Diameter"},{s:"T",d:"Thickness"},{s:"ρ",d:"Density"}]
            : [{s:"L",d:"Length"},{s:"W",d:"Width"},{s:"T",d:"Thickness"},{s:"ρ",d:"Density"}]
          }
        />
      </div>

      <AD position="Below Plate Calculator" size="incontent" />
      
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">How to Calculate Plate Weight?</h2>
        <p>Plate weight is the simplest calculation: <span className="text-sky-400 font-mono">Weight = Length × Width × Thickness × Density</span>. All dimensions must be in the same unit (this calculator converts mm to meters internally).</p>
        <p className="mt-3">A standard MS plate of 1000mm × 500mm × 6mm weighs approximately <strong className="text-orange-500">23.55 kg</strong>. For common sizes like 1250×2500mm (4×8 feet) in 6mm thickness, the weight is about 117.75 kg.</p>
        
        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">Circle Plate Weight Formula</h3>
        <p>For circular plates (round discs, flanges, blanks): <span className="text-sky-400 font-mono">Weight = π/4 × Diameter² × Thickness × Density</span>. For example, a 300mm diameter × 10mm thick MS circle plate weighs <strong className="text-orange-500">5.55 kg</strong>.</p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">MS Plate Weight Chart (per sq. meter)</h3>
        <div className="grid grid-cols-3 gap-2">
          {[["3mm","23.55 kg"],["5mm","39.25 kg"],["6mm","47.10 kg"],["8mm","62.80 kg"],["10mm","78.50 kg"],["12mm","94.20 kg"],["16mm","125.60 kg"],["20mm","157.00 kg"],["25mm","196.25 kg"]].map(([th,wt]) => (
            <div key={th} className="p-2 rounded bg-gray-900 border border-slate-800">
              <span className="text-orange-500 font-mono text-[13px] font-bold">{th}</span>
              <span className="text-slate-400 text-[11px] ml-2">{wt}</span>
            </div>
          ))}
        </div>
      </SEOBlock>

      <FAQ items={[
        { q: "What is the weight of 6mm MS plate per square meter?", a: "A 6mm thick Mild Steel plate weighs 47.10 kg per square meter. This is calculated as 1 × 1 × 0.006 × 7850 = 47.10 kg." },
        { q: "How to calculate circle plate weight?", a: "Use the formula π/4 × D² × T × Density. Switch to the 'Circle Plate' tab above, enter the diameter and thickness in mm, and the tool will calculate the weight instantly." },
        { q: "Does this tool account for the weight of chequered (checker) plates?", a: "This calculator is designed for plain flat plates. Chequered plates have a raised diamond pattern that adds approximately 5% to 8% to the total weight, depending on the thickness and design." },
        { q: "Can I calculate the weight of very thin metal sheets or foils?", a: "Yes, as long as you input the exact thickness in millimeters (e.g., 0.5 mm or 1.2 mm), the tool will accurately calculate the weight in kilograms or grams." },
        { q: "What is the formula for MS flange blank weight?", a: "Flanges are circular plates. Use the Circle Plate tab and enter the outer diameter and thickness. For ring-shaped flanges, calculate the outer disc weight minus the inner hole disc weight." },
        { q: "Why is my calculated weight slightly different from the supplier's weighbridge?", a: "The calculated weight is the 'theoretical weight' based on exact density. Real-world plates often have a positive thickness tolerance (rolling margin) which can make actual physical plates slightly heavier." }
      ]} />
      
      <RelatedCalcs currentId="plate" />
    </div>
  );
}