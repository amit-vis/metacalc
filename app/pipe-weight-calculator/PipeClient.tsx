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
        <p style={{ color: "#4ade80", fontSize: 12, marginTop: 2 }}>metacalc.in/{route.path}</p>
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

      {/* ── SEO BLOCK 1: How to Calculate (existing, improved) ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">How to Calculate Pipe Weight?</h2>
        <p>Pipe weight calculation uses the mathematical volume of a hollow cylinder: <span className="text-sky-400 font-mono">Weight = π/4 × (OD² − ID²) × Length × Density</span>. Here, OD is the Outer Diameter and ID is the Inner Diameter (which equals OD minus twice the wall thickness).</p>
        <p className="mt-3">For example, a 2-inch (60.3mm OD) Schedule 40 pipe in Mild Steel with a 3.91mm wall thickness weighs approximately <strong className="text-orange-500">5.44 kg per meter</strong>. For a standard 6-meter commercial length, the total weight is about 32.64 kg.</p>
        <p className="mt-3">This formula works for all circular hollow sections regardless of the material. Simply change the density value: Mild Steel uses 7850 kg/m³, Stainless Steel 304 uses 7930 kg/m³, and Aluminium 6061 uses 2710 kg/m³. The calculator above handles this automatically when you select a material.</p>
        
        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">Common Pipe Sizes & Weights (Mild Steel SCH 40)</h3>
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

      {/* ── SEO BLOCK 2: Round Pipe vs Rectangular Tube ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Round Pipe vs Rectangular / Square Tube — When to Use Which?</h2>
        <p className="mb-3">
          Round pipes and rectangular tubes are both hollow sections, but they serve very different purposes in construction and fabrication. Understanding the difference helps you choose the right section for your project and estimate material weight accurately.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Round pipes</strong> are the standard choice for fluid transport — water supply, gas lines, oil pipelines, and steam systems. Their circular cross-section distributes internal pressure evenly across the wall, making them the most efficient shape for pressurized applications. Round pipes are specified by NB (Nominal Bore) and Schedule, and follow standards like IS 1239 (ERW), IS 3589 (large diameter), and ASTM A106 (seamless).
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Rectangular and square tubes (RHS/SHS)</strong> are primarily used as structural members — columns, frames, trusses, gates, railings, and furniture. Their flat surfaces make welding and bolting connections much easier than with round sections. They follow IS 4923 in India and are specified by Width × Height × Thickness (e.g., 50×50×3mm).
        </p>
        <p className="mb-3">
          The weight calculation formula differs between the two. For round pipes: <span className="text-sky-400 font-mono">W = π/4 × (OD² − ID²) × L × ρ</span>. For rectangular tubes: <span className="text-sky-400 font-mono">W = [W×H − (W−2t)(H−2t)] × L × ρ</span>. This calculator supports both — switch between them using the toggle above.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 3: GI Pipe Weight ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">GI Pipe Weight Calculation — How Galvanizing Affects Weight</h2>
        <p className="mb-3">
          GI (Galvanized Iron) pipes are mild steel pipes coated with a layer of zinc through hot-dip galvanizing. This zinc coating protects the pipe from rust and corrosion, making GI pipes the standard choice for domestic water supply, plumbing, and outdoor applications in India.
        </p>
        <p className="mb-3">
          The base dimensions (OD and wall thickness) of a GI pipe are identical to an MS pipe of the same size. However, the hot-dip zinc coating adds approximately 80 to 120 microns of thickness on each side, which increases the weight by roughly <strong className="text-orange-500">3% to 5%</strong> compared to bare MS pipe.
        </p>
        <p className="mb-3">
          For weight estimation, you can use this calculator with the "GI (Galvanized Iron)" material option, which uses the same base density as MS (7850 kg/m³). For a more precise estimate on GI pipe, add 3–5% to the calculated MS weight. At the steel market or hardware shop, GI pipe will always weigh slightly more than the theoretical value due to the zinc layer and manufacturing tolerances.
        </p>
        <p className="mb-3">
          GI pipes in India are graded as Light, Medium, and Heavy class under IS 1239. Medium class is roughly equivalent to SCH 40 and is the most commonly stocked variety. Heavy class corresponds approximately to SCH 80 and is used for fire fighting lines and higher pressure applications.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 4: Common Mistakes in Pipe Weight ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Common Mistakes in Pipe Weight Calculation</h2>
        <p className="mb-3">
          <strong className="text-slate-200">1. Confusing NB with OD:</strong> This is the most common error. A "2-inch pipe" does not have a 2-inch (50.8mm) outer diameter — its actual OD is 60.3mm. NB (Nominal Bore) is just a label, not a physical measurement. Always use the actual OD value from the standard tables when calculating weight. Using NB as OD will give you a completely wrong result.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">2. Using the wrong wall thickness:</strong> Wall thickness varies by schedule. A 4-inch pipe can have a wall thickness of 3.05mm (SCH 10) or 13.49mm (SCH 160) — the weight difference is massive. Always confirm the exact schedule before calculating. In India, if no schedule is specified, SCH 40 is the default assumption for general purpose piping.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">3. Ignoring manufacturing tolerances:</strong> Steel mills operate with positive rolling tolerances of +5% to +12.5%. This means the actual pipe at the weighbridge will almost always be heavier than the theoretical calculation. For cost estimation, it is good practice to add 5–8% to the calculated weight.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">4. Mixing up units:</strong> OD and wall thickness should be in the same unit (mm). Length is often entered in meters or feet — make sure your formula is consistent. This calculator accepts length in mm and handles the conversion internally.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 5: Box Pipe / Square Tube Sizes in India ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Box Pipe & Square Tube — Common Sizes in India</h2>
        <p className="mb-3">
          Square and rectangular hollow sections (SHS/RHS), commonly called "box pipes" in the Indian market, are widely used for structural fabrication — gates, grills, window frames, furniture, and light structural columns. They are manufactured as per IS 4923 and are available in MS (black) and GI (galvanized) finish.
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Size (mm)", "Thickness (mm)", "Wt/m (kg)", "Common Use"].map(h =>
                  <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {[
                ["20×20", "1.5 – 2.0", "0.84 – 1.07", "Furniture, light frames"],
                ["25×25", "1.5 – 2.0", "1.07 – 1.36", "Window grills, racks"],
                ["40×40", "2.0 – 3.0", "1.83 – 2.65", "Gates, railing, small structures"],
                ["50×50", "2.5 – 3.0", "2.89 – 3.42", "Main gates, frames, columns"],
                ["75×75", "3.0 – 4.0", "5.29 – 6.92", "Structural columns, trusses"],
                ["100×50", "3.0 – 4.0", "5.29 – 6.92", "Beams, door frames, supports"],
                ["100×100", "4.0 – 6.0", "9.42 – 13.77", "Heavy structural, industrial"],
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
        <p className="mt-3 text-slate-500 text-[12px]">
          Box pipes in India are commonly available in 6-meter and 12-meter lengths. Thickness below 2mm is considered light duty and is used for furniture and decorative work. For structural load-bearing applications, 3mm and above is recommended.
        </p>
      </SEOBlock>

      <AD position="Below Pipe Content" size="incontent" />

      {/* ── FAQ (expanded from 4 to 10) ── */}
      <FAQ items={[
        { q: "What is the weight of 2 inch MS pipe per meter?", a: "A 2-inch (60.3mm OD) SCH 40 Mild Steel pipe with 3.91mm wall thickness weighs approximately 5.44 kg per meter. For a standard 6-meter commercial length, the total weight is about 32.64 kg. In SCH 80 (WT 5.54mm), the same 2-inch pipe weighs 7.48 kg/m." },
        { q: "What is the weight of 4 inch MS pipe per meter?", a: "A 4-inch (114.3mm OD) SCH 40 pipe weighs approximately 16.07 kg per meter with a wall thickness of 6.02mm. A 6-meter piece weighs about 96.4 kg. In SCH 80 (WT 8.56mm), the weight increases to 22.32 kg/m — a significant difference that affects transport and installation cost." },
        { q: "How do I calculate GI pipe weight?", a: "GI pipe has the same base dimensions as MS pipe. Calculate the weight using the MS formula, then add 3–5% for the zinc coating. For example, if a 2-inch MS pipe weighs 5.44 kg/m, the GI version weighs approximately 5.60–5.71 kg/m. This calculator includes a GI material option for convenience." },
        { q: "What is the difference between NB and OD?", a: "NB (Nominal Bore) is a standard label (like '2 inch'), not an actual measurement. OD (Outer Diameter) is the real physical dimension. A 2-inch NB pipe has an OD of 60.3mm — not 2 inches (50.8mm). The NB designation is historical and does not correspond to any measured dimension of the pipe. Always use OD for weight calculation." },
        { q: "Does this calculator work for both seamless and welded pipes?", a: "Yes, the weight calculation formula applies to both seamless and ERW (welded) pipes of the same OD and wall thickness. Seamless pipes may weigh slightly more in practice due to wider manufacturing tolerances (up to +12.5% as per ASTM A106), but for estimation purposes, the theoretical weight is identical." },
        { q: "How to calculate rectangular / box pipe weight?", a: "For rectangular tubes, the formula is: Weight = [Width × Height − (Width − 2t)(Height − 2t)] × Length × Density. Switch to the 'Rectangular Tube' mode in this calculator, enter width, height, wall thickness, and length — the result is instant. For example, a 50×50×3mm MS square tube weighs approximately 3.42 kg per meter." },
        { q: "What is D²/162 formula and can I use it for pipes?", a: "D²/162 is a shortcut formula for solid round bars only — it gives the weight per meter of a solid MS rod. For hollow pipes, you must use the hollow cylinder formula: π/4 × (OD² − ID²) × L × ρ. Using D²/162 on a pipe will give an incorrect, much higher weight because it assumes the section is solid." },
        { q: "Why is the actual pipe weight different from the calculated weight?", a: "Steel mills have positive rolling tolerances: +5% to +10% for ERW pipes (IS 1239) and up to +12.5% for seamless pipes (ASTM A106). This means the actual pipe will almost always weigh slightly more than the theoretical chart value. Suppliers charge based on actual weighbridge weight, not theoretical weight." },
        { q: "What pipe schedule is used for domestic plumbing in India?", a: "SCH 40 (equivalent to GI Medium class under IS 1239) is the standard for domestic water supply and plumbing. For fire fighting lines, SCH 80 (GI Heavy class) is typically specified. Most residential plumbing in India uses ½-inch to 1-inch GI or CPVC pipes in SCH 40." },
        { q: "How to convert pipe weight from kg/m to kg/foot?", a: "Multiply the kg/m value by 0.3048 (since 1 foot = 0.3048 meters). For example, if a pipe weighs 5.44 kg/m, its weight per foot is 5.44 × 0.3048 = 1.66 kg/ft. This is useful when dealing with suppliers who quote in feet rather than meters." },
      ]} />
      
      <RelatedCalcs currentId="pipe" />
    </div>
  );
}