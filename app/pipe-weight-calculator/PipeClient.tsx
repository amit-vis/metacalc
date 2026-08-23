"use client";

import React, { useState, useMemo } from "react";
import { MATERIALS, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, AD, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";

export default function PipeClient({ route }: { route: RouteData }) {
  const [od, setOd] = useState("60.3"); 
  const [wt, setWt] = useState("3.91"); 
  const [len, setLen] = useState("6000");
  const [mat, setMat] = useState("Mild Steel (IS 2062)"); 
  const [pcs, setPcs] = useState("1");
  const [shape, setShape] = useState("round");
  const [sqW, setSqW] = useState("50"); 
  const [sqH, setSqH] = useState("50"); 
  const [sqT, setSqT] = useState("3"); 
  const [sqL, setSqL] = useState("6000");

  // 1. एरर चेकिंग लॉजिक
  const odNum = parseFloat(od), wtNum = parseFloat(wt), lenNum = parseFloat(len), pcsNum = parseInt(pcs) || 1;
  const isOdError = od !== "" && (isNaN(odNum) || odNum <= 0);
  const isWtError = wt !== "" && (isNaN(wtNum) || wtNum <= 0 || (shape === "round" && wtNum * 2 >= odNum));
  const isLenError = len !== "" && (isNaN(lenNum) || lenNum <= 0);

  const sqWNum = parseFloat(sqW), sqHNum = parseFloat(sqH), sqTNum = parseFloat(sqT), sqLNum = parseFloat(sqL);
  const isSqWError = sqW !== "" && (isNaN(sqWNum) || sqWNum <= 0);
  const isSqHError = sqH !== "" && (isNaN(sqHNum) || sqHNum <= 0);
  const isSqTError = sqT !== "" && (isNaN(sqTNum) || sqTNum <= 0 || sqTNum * 2 >= Math.min(sqWNum, sqHNum));
  const isSqLError = sqL !== "" && (isNaN(sqLNum) || sqLNum <= 0);

  const weight = useMemo(() => {
    const d = MATERIALS[mat]?.density || 7850;
    if (shape === "round") {
      if (isOdError || isWtError || isLenError) return 0;
      const O = odNum / 1000, W = wtNum / 1000, L = lenNum / 1000;
      const I = O - 2 * W; 
      if (I < 0) return 0;
      return (Math.PI / 4) * (O * O - I * I) * L * d;
    }
    if (isSqWError || isSqHError || isSqTError || isSqLError) return 0;
    const W = sqWNum / 1000, H = sqHNum / 1000, T = sqTNum / 1000, L = sqLNum / 1000;
    return (W * H - (W - 2 * T) * (H - 2 * T)) * L * d;
  }, [odNum, wtNum, lenNum, mat, shape, sqWNum, sqHNum, sqTNum, sqLNum, isOdError, isWtError, isLenError, isSqWError, isSqHError, isSqTError, isSqLError]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", marginBottom: 4 }}>{route.h1}</h1>
      <p style={{ color: "#64748b", fontSize: 13, marginBottom: 16 }}>{route.subtitle}</p>

      {/* Google Preview */}
      <div className="mb-5 rounded-lg p-3" style={{ background: "#0c1222", border: "1px solid #1e293b" }}>
        <p style={{ color: "#38bdf8", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>🔍 Google Preview</p>
        <p style={{ color: "#8ab4f8", fontSize: 16, fontWeight: 400, lineHeight: 1.3 }}>{route.metaTitle}</p>
        <p style={{ color: "#4ade80", fontSize: 12, marginTop: 2 }}>metalcalc.in/{route.path}</p>
        <p style={{ color: "#9aa0a6", fontSize: 12, marginTop: 2, lineHeight: 1.5 }}>{route.metaDesc}</p>
      </div>

      <div className="rounded-xl p-5" style={{ background: "#111827", border: "1px solid #1e293b" }}>
        <div className="flex gap-2 mb-4">
          {[{k:"round",l:"⊘ Round Pipe"},{k:"rectangular",l:"▭ Rectangular Tube"}].map(s => (
            <button key={s.k} onClick={() => setShape(s.k)} className="px-4 py-2 rounded-lg text-sm font-semibold"
              style={{ background: shape===s.k?"#f97316":"#1e293b", color: shape===s.k?"#000":"#94a3b8", border:`1.5px solid ${shape===s.k?"#f97316":"#334155"}` }}>{s.l}</button>
          ))}
        </div>
        
        <Select label="Material" value={mat} onChange={setMat} options={Object.keys(MATERIALS)} />
        
        {shape==="round" ? (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <Input label="Outer Diameter" unit="mm" value={od} onChange={setOd} info="OD" error={isOdError} errorMessage="Must be > 0" />
            <Input label="Wall Thickness" unit="mm" value={wt} onChange={setWt} info="WT" error={isWtError} errorMessage="Invalid thickness" />
            <Input label="Length" unit="mm" value={len} onChange={setLen} error={isLenError} errorMessage="Must be > 0" />
            <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <Input label="Width" unit="mm" value={sqW} onChange={setSqW} error={isSqWError} errorMessage="Must be > 0" />
            <Input label="Height" unit="mm" value={sqH} onChange={setSqH} error={isSqHError} errorMessage="Must be > 0" />
            <Input label="Wall Thickness" unit="mm" value={sqT} onChange={setSqT} error={isSqTError} errorMessage="Invalid thickness" />
            <Input label="Length" unit="mm" value={sqL} onChange={setSqL} error={isSqLError} errorMessage="Must be > 0" />
            <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} />
          </div>
        )}
        
        <Result weight={weight} pieces={pcsNum} material={mat}
          calcType={shape === "round" ? "Round Pipe" : "Rectangular Tube"}
          category="Pipe / Tube"
          inputs={shape === "round"
            ? [{ label: "Outer Diameter", value: od, unit: "mm" }, { label: "Wall Thickness", value: wt, unit: "mm" }, { label: "Length", value: len, unit: "mm" }]
            : [{ label: "Width", value: sqW, unit: "mm" }, { label: "Height", value: sqH, unit: "mm" }, { label: "Wall Thickness", value: sqT, unit: "mm" }, { label: "Length", value: sqL, unit: "mm" }]
          }
        />
        
        <Formula title="Pipe Weight Formula" formula={shape==="round"?"W = π/4 × (OD² − ID²) × L × ρ":"W = [W×H − (W−2t)(H−2t)] × L × ρ"}
          vars={[{s:"OD",d:"Outer Diameter"},{s:"ID",d:"Inner Diameter"},{s:"L",d:"Length in meters"},{s:"ρ",d:"Material Density in kg/m³"}]} />
      </div>

      <AD position="Below Pipe Calculator" size="incontent" />

      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">How to Calculate Pipe Weight?</h2>
        <p>Pipe weight calculation uses the mathematical volume of a hollow cylinder: <span className="text-sky-400 font-mono">Weight = π/4 × (OD² − ID²) × Length × Density</span>. Here, OD is the Outer Diameter and ID is the Inner Diameter (which equals OD minus twice the wall thickness).</p>
        <p className="mt-3">For example, a 2-inch (60.3mm OD) Schedule 40 pipe in Mild Steel with a 3.91mm wall thickness weighs approximately <strong className="text-orange-500">5.44 kg per meter</strong>. For a standard 6-meter commercial length, the total weight is about 32.64 kg.</p>
        
        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">Common Pipe Sizes & Weights (Mild Steel)</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["NB (inch)", "OD (mm)", "WT (mm)", "Wt/m (kg)", "6m Wt (kg)"].map(h =>
                  <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {[
                ["½″", "21.3", "2.77", "1.27", "7.62"], 
                ["¾″", "26.7", "2.87", "1.69", "10.14"],
                ["1″", "33.4", "3.38", "2.50", "15.00"], 
                ["1½″", "48.3", "3.68", "4.05", "24.30"],
                ["2″", "60.3", "3.91", "5.44", "32.64"], 
                ["3″", "88.9", "5.49", "11.29", "67.74"],
                ["4″", "114.3", "6.02", "16.07", "96.42"], 
                ["6″", "168.3", "7.11", "28.26", "169.56"]
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800">
                  {row.map((cell, j) => (
                    <td key={j} className={`px-3 py-2 font-mono ${j===0 ? "text-orange-500 font-bold" : "text-slate-300"}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SEOBlock>

      <FAQ items={[
        { q: "What is the weight of 2 inch MS pipe per meter?", a: "A 2-inch (60.3mm OD) Mild Steel pipe weighs approximately 5.44 kg per meter." },
        { q: "Does this calculator work for both seamless and welded pipes?", a: "Yes, the weight calculation formula applies to both seamless and ERW (welded) pipes. However, welded pipes might have a microscopically higher weight due to the weld seam, but for estimation purposes, this tool is highly accurate." },
        { q: "Why do I need to enter Outer Diameter (OD) instead of Nominal Bore (NB)?", a: "NB (Nominal Bore) is a standard pipe designation, not the exact physical measurement. To calculate the precise volume and weight, the exact physical Outer Diameter (OD) in mm is required." },
        { q: "How accurate is the rectangular tube weight calculation?", a: "The rectangular and square hollow section (RHS/SHS) calculation is highly accurate as it subtracts the inner hollow volume from the total outer volume. Just ensure you enter the exact wall thickness." }
      ]} />
      
      <RelatedCalcs currentId="pipe" />
    </div>
  );
}