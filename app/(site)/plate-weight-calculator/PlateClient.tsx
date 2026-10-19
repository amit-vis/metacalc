"use client";
import React, { useState, useMemo } from "react";
import { MATERIALS, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";
import { BuyCta } from "@/components/buyctx";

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
      <p className="text-slate-400 text-[13px] mb-4">{route.subtitle}</p>
      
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
        <BuyCta requirement="MS Plate (IS 2062)"/>
      </div>

      {/* <AD position="Below Plate Calculator" size="incontent" /> */}

      {/* ── SEO BLOCK 1: How to Calculate (existing, improved) ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">How to Calculate Plate Weight?</h2>
        <p>Plate weight is the simplest calculation: <span className="text-sky-400 font-mono">Weight = Length × Width × Thickness × Density</span>. All dimensions must be in the same unit (this calculator converts mm to meters internally).</p>
        <p className="mt-3">A standard MS plate of 1000mm × 500mm × 6mm weighs approximately <strong className="text-orange-500">23.55 kg</strong>. For the common 1250×2500mm sheet (≈ 4×8 feet, 3.125 m²) in 6mm thickness, the weight is about 147.19 kg.</p>
        <p className="mt-3">The same formula works for any material — just change the density. Stainless Steel 304 uses 7930 kg/m³ (about 1% heavier than MS), while Aluminium 6061 uses 2700 kg/m³ (roughly one-third the weight of steel). Select your material above and the calculator handles the density automatically.</p>
        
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

      {/* ── SEO BLOCK 2: Standard Plate Sizes in India ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Standard MS Plate Sizes Available in India</h2>
        <p className="mb-3">
          MS plates in India are manufactured and stocked in standard sheet sizes. Knowing these sizes helps you plan material procurement and minimize cutting waste. The most common sizes available at steel dealers and stockyards are listed below.
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Size (mm)", "Size (feet)", "Thickness Range", "Typical Use"].map(h =>
                  <th key={h} className="px-3 py-2 text-left text-slate-400 border-b border-slate-800">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {[
                ["1250 × 2500", "4′ × 8′", "1.6mm – 50mm", "Most common — fabrication, shuttering, general work"],
                ["1500 × 3000", "5′ × 10′", "3mm – 80mm", "Structural, boiler, pressure vessel"],
                ["1500 × 6000", "5′ × 20′", "6mm – 120mm", "Heavy structural, shipbuilding, bridges"],
                ["2000 × 6000", "6.5′ × 20′", "8mm – 150mm", "Large fabrication, heavy equipment base plates"],
                ["1220 × 2440", "4′ × 8′", "0.5mm – 3mm", "Thin sheets — roofing, ducting, auto body panels"],
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-mono font-bold">{row[0]}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{row[1]}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{row[2]}</td>
                  <td className="px-3 py-2 text-slate-400">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-slate-400 text-[12px]">
          Thickness ranges above are typical stockist ranges and vary by mill. Plates up to about 5–6mm are often called "sheets" in the Indian market. Above 6mm, they are referred to as "plates." The 1250×2500mm (4×8 feet) size is the most commonly stocked and readily available at local steel shops.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 3: Plate vs Sheet vs Shim ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Plate vs Sheet vs Shim — What's the Difference?</h2>
        <p className="mb-3">
          <strong className="text-slate-200">Plate</strong> refers to flat steel products with a thickness of 6mm and above. Plates are used in structural applications — base plates, gusset plates, stiffeners, and heavy fabrication. They are typically hot-rolled and supplied in cut-to-size pieces or standard sheet sizes. Common grades in India are IS 2062 E250 (general structural use) and, for boilers and pressure vessels, IS 2002 or ASME SA 516 Grade 70.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Sheet</strong> refers to flat steel products thinner than 6mm, typically ranging from 0.5mm to 5mm. Sheets are used for roofing, cladding, ducting, auto body panels, and light fabrication. They can be hot-rolled (HR) or cold-rolled (CR). Cold-rolled sheets have a smoother surface finish and tighter thickness tolerances, making them suitable for visible or precision applications.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Shim</strong> refers to very thin precision-ground flat stock, typically 0.05mm to 2mm thick. Shims are used for alignment, spacing, and leveling in machinery installation. They are available in MS, SS, brass, and aluminium. Shim weight is calculated using the same L × W × T × ρ formula — just enter the exact thickness in mm.
        </p>
        <p className="mb-3">
          The weight formula is identical for all three — the only difference is the thickness value. This calculator works for any thickness from 0.01mm foil to 200mm heavy plate.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 4: Chequered Plate / Checker Plate ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Chequered Plate (Checker Plate) Weight Calculation</h2>
        <p className="mb-3">
          Chequered plates (also called checker plates, diamond plates, or tear drop plates) have a raised pattern on one surface that provides anti-slip grip. They are widely used for staircase treads, platform flooring, truck bed linings, and industrial walkways.
        </p>
        <p className="mb-3">
          The raised pattern adds extra material on top of the base plate thickness. Because the pattern height is roughly the same whatever the base thickness, the extra weight is closer to a <strong className="text-orange-500">fixed 2–3 kg per m²</strong> than a fixed percentage (so it is ~10% on a 3mm plate but only ~2.5% on a 12mm plate). Chequered plates in India are made to IS 3502.
        </p>
        <p className="mb-3">
          To estimate chequered plate weight, calculate the plain plate weight for the base thickness and add about 2–3 kg per m² of plate area. For example, a 6mm plate is 47.10 kg/m² plain; published nominal weight for 6mm chequered plate is about 50.1 kg/m². Pattern type (diamond, teardrop) and mill also change the figure — use the mill chart for billing.
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Base Thickness", "Plain Wt/m² (kg)", "Chequered Wt/m² (approx)"].map(h =>
                  <th key={h} className="px-3 py-2 text-left text-slate-400 border-b border-slate-800">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {[
                ["3mm", "23.55", "25.6 – 26.6"],
                ["5mm", "39.25", "41.3 – 42.3"],
                ["6mm", "47.10", "49.1 – 50.1"],
                ["8mm", "62.80", "64.8 – 65.8"],
                ["10mm", "78.50", "80.5 – 81.5"],
                ["12mm", "94.20", "96.2 – 97.2"],
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-mono font-bold">{row[0]}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{row[1]}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SEOBlock>

      {/* ── SEO BLOCK 5: Circle Plate / Flange Blanks ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Circle Plate & Flange Blank Weight Guide</h2>
        <p className="mb-3">
          Circular plates are used extensively in industrial fabrication for flanges, end caps, blanking plates, base plates for columns, and pressure vessel heads. They are typically flame-cut or laser-cut from standard rectangular plates.
        </p>
        <p className="mb-3">
          The weight of a circle plate is calculated as: <span className="text-sky-400 font-mono">Weight = π/4 × D² × T × Density</span>. A circular plate always weighs approximately <strong className="text-orange-500">78.54%</strong> of a square plate with sides equal to the circle's diameter (because π/4 ≈ 0.7854). This ratio is useful for quick mental estimation.
        </p>
        <p className="mb-3">
          For ring-shaped flanges (with a center hole), calculate the weight of the outer disc and subtract the weight of the inner hole disc. For example, a flange with 300mm OD, 150mm ID, and 20mm thickness: Outer disc weight − Inner disc weight = 11.10 kg − 2.78 kg = <strong className="text-orange-500">8.32 kg</strong>.
        </p>
        <p className="mb-3">
          Switch to the Circle Plate tab in the calculator above and enter the diameter and thickness to get instant results. For ring flanges, calculate outer and inner separately and subtract manually.
        </p>
      </SEOBlock>
{/* 
      <AD position="Below Plate Content" size="incontent" /> */}

      {/* ── FAQ (expanded from 6 to 12) ── */}
      <FAQ items={[
        { q: "What is the weight of 6mm MS plate per square meter?", a: "A 6mm thick Mild Steel plate weighs 47.10 kg per square meter (1 × 1 × 0.006 × 7850). A standard 1250×2500mm sheet (3.125 m²) at 6mm thickness weighs approximately 147.19 kg." },
        { q: "What is the weight of 10mm MS plate per square meter?", a: "A 10mm thick MS plate weighs 78.50 kg per square meter (1 × 1 × 0.010 × 7850). A standard 1250×2500mm (4×8 feet) plate in 10mm thickness weighs approximately 245.3 kg." },
        { q: "How to calculate circle plate weight?", a: "Use the formula π/4 × D² × T × Density. Switch to the 'Circle Plate' tab above, enter the diameter and thickness in mm, and the tool will calculate the weight instantly. A 300mm diameter × 10mm thick MS circle plate weighs approximately 5.55 kg." },
        { q: "How to calculate the weight of a ring-shaped flange?", a: "Calculate the outer disc weight and subtract the inner hole disc weight. Use the circle plate formula twice: once for the outer diameter and once for the inner diameter, then subtract. For example, a 300mm OD × 150mm ID × 20mm thick ring flange weighs approximately 8.32 kg in MS." },
        { q: "What is the weight of a 4×8 feet MS plate?", a: "Indian mills supply the metric 1250 × 2500mm size (3.125 m²) for '4×8'. In MS: 6mm = 147.19 kg, 10mm = 245.31 kg, 12mm = 294.38 kg, 16mm = 392.50 kg, 20mm = 490.63 kg. A true imperial 4×8 ft sheet (1219 × 2438mm, 2.972 m²) is about 5% lighter: 6mm ≈ 140.0 kg." },
        { q: "Does this tool account for the weight of chequered (checker) plates?", a: "This calculator is designed for plain flat plates. Chequered plates have a raised pattern that adds roughly 2–3 kg per m² to the plain plate weight (not a fixed percentage). Calculate the plain plate weight and add about 2–3 kg for every square metre of plate." },
        { q: "What is the difference between HR and CR sheet weight?", a: "For the same dimensions, HR (Hot Rolled) and CR (Cold Rolled) sheets weigh the same — both use the same steel density of 7850 kg/m³. The difference is in surface finish and thickness tolerance: CR sheets are smoother and have tighter tolerances, while HR sheets may have slight thickness variations." },
        { q: "Can I calculate the weight of very thin metal sheets or foils?", a: "Yes, as long as you input the exact thickness in millimeters (e.g., 0.5mm or 1.2mm), the tool will accurately calculate the weight. For very thin foils (0.05mm or less), the result will be in grams — this is useful for shim and gasket material estimation." },
        { q: "What is the weight of SS 304 plate per square meter?", a: "SS 304 has a density of 7930 kg/m³, slightly higher than MS (7850). A 6mm SS 304 plate weighs 47.58 kg/m² compared to 47.10 kg/m² for MS — about 1% heavier. For SS 316 (density 8000), the 6mm plate weighs 48.00 kg/m²." },
        { q: "How much does an aluminium plate weigh compared to MS?", a: "Aluminium 6061 has a density of 2700 kg/m³, which is roughly one-third of MS (7850 kg/m³). A 6mm aluminium plate weighs 16.20 kg/m² versus 47.10 kg/m² for MS. This weight saving makes aluminium ideal for aerospace, marine, and transport applications." },
        { q: "What is the formula for MS flange blank weight?", a: "Flanges are circular plates. Use the Circle Plate tab and enter the outer diameter and thickness. For ring-shaped flanges with a bore hole, calculate the outer disc weight minus the inner hole disc weight. The formula is: π/4 × (OD² − ID²) × Thickness × Density." },
        { q: "Why is my calculated weight slightly different from the supplier's weighbridge?", a: "The calculated weight is the 'theoretical weight' based on nominal dimensions and exact density. Real plates are rolled within thickness tolerances (IS 1852 for hot-rolled plates), so actual weight can be slightly above or below the theoretical value — and thicker-than-nominal plates are common in practice. Suppliers usually charge on weighbridge weight." },
      ]} />
      
      <RelatedCalcs currentId="plate" />
    </div>
  );
}