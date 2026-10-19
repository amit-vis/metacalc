"use client";

import React, { useState, useMemo } from "react";
import { MATERIALS, RouteData, IS1239_PIPES, rhsAreaMm2, rhsKgPerM } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";
import { BuyCta } from "@/components/buyctx";

export default function PipeClient({ route }: { route: RouteData }) {
  const [od, setOd] = useState("60.3"); 
  const [wt, setWt] = useState("3.6");   // IS 1239 Medium (B) — 50 NB 
  const [len, setLen] = useState("6000");
  const [mat, setMat] = useState("Mild Steel (IS 2062)"); 
  const [pcs, setPcs] = useState("1");
  const [shape, setShape] = useState("round");
  const [sqW, setSqW] = useState("50"); 
  const [sqH, setSqH] = useState("50"); 
  const [sqT, setSqT] = useState("3"); 
  const [sqL, setSqL] = useState("6000");
  const [sharp, setSharp] = useState(false); // false = rounded corners (as-manufactured)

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
    const areaM2 = rhsAreaMm2(sqWNum, sqHNum, sqTNum, !sharp) / 1e6;
    return areaM2 * (sqLNum / 1000) * d;
  }, [odNum, wtNum, lenNum, mat, shape, sqWNum, sqHNum, sqTNum, sqLNum, sharp, isOdError, isWtError, isLenError, isSqWError, isSqHError, isSqTError, isSqLError]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", marginBottom: 4 }}>{route.h1}</h1>
      <p style={{ color: "#64748b", fontSize: 13, marginBottom: 16 }}>{route.subtitle}</p>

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
            <label className="col-span-2 flex items-center gap-2 text-[12px] text-slate-400 cursor-pointer select-none">
              <input type="checkbox" checked={sharp} onChange={e => setSharp(e.target.checked)} />
              Sharp corners (textbook formula) — untick for real rounded-corner tubes (IS 4923 / EN 10219)
            </label>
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
        
        <Formula title="Pipe Weight Formula" formula={shape==="round"?"W = π/4 × (OD² − ID²) × L × ρ":(sharp?"W = [W×H − (W−2t)(H−2t)] × L × ρ":"W = {[W×H − (W−2t)(H−2t)] − 3(4−π)t²} × L × ρ")}
          vars={[{s:"OD",d:"Outer Diameter"},{s:"ID",d:"Inner Diameter"},{s:"L",d:"Length in meters"},{s:"ρ",d:"Material Density in kg/m³"}]} />
           <BuyCta requirement="MS Round Pipe (IS 1239)"/>
      </div>

      {/* <AD position="Below Pipe Calculator" size="incontent" /> */}

      {/* ── SEO BLOCK 1: How to Calculate (existing, improved) ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">How to Calculate Pipe Weight?</h2>
        <p>Pipe weight calculation uses the mathematical volume of a hollow cylinder: <span className="text-sky-400 font-mono">Weight = π/4 × (OD² − ID²) × Length × Density</span>. Here, OD is the Outer Diameter and ID is the Inner Diameter (which equals OD minus twice the wall thickness).</p>
        <p className="mt-3">For example, a 2-inch (50 NB, 60.3mm OD) IS 1239 Medium class MS pipe with 3.6mm wall weighs about <strong className="text-orange-500">5.03 kg per meter</strong> — about 30.2 kg for a standard 6-meter length. The same size in ASME SCH 40 (3.91mm wall) weighs 5.44 kg/m.</p>
        <p className="mt-3">This formula works for all circular hollow sections regardless of the material. Simply change the density value: Mild Steel uses 7850 kg/m³, Stainless Steel 304 uses 7930 kg/m³, and Aluminium 6061 uses 2700 kg/m³. The calculator above handles this automatically when you select a material.</p>
        
        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">MS Pipe Weights — IS 1239 (Part 1) Light / Medium / Heavy</h3>
        <p className="mb-2 text-[13px]">In India, &quot;MS pipe&quot; normally means IS 1239 ERW pipe. The OD is the same for all three classes; only the wall thickness changes. If a drawing says just &quot;50 NB MS pipe&quot;, Medium (B class) is usually meant.</p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["NB", "OD (mm)", "Light (A) t / kg/m", "Medium (B) t / kg/m", "Heavy (C) t / kg/m"].map(h =>
                  <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {Object.entries(IS1239_PIPES).map(([nb, p]) => (
                <tr key={nb} className="border-b border-slate-800">
                  <td className="px-3 py-2 font-mono text-orange-500 font-bold">{nb} ({p.inch}″)</td>
                  <td className="px-3 py-2 font-mono text-slate-300">{p.od}</td>
                  {[p.light, p.medium, p.heavy].map((c, j) => (
                    <td key={j} className="px-3 py-2 font-mono text-slate-300">{c ? `${c.t} / ${c.kgPerM}` : "—"}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-slate-500 text-[12px]">Source: IS 1239 (Part 1):2004 nominal weights (mill charts of Jindal, Tata, Apollo use the same values). Standard length 6 m. Weight tolerance: Light −8%, Medium/Heavy −10%.</p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">ASME B36.10 SCH 40 Weights (export / oil &amp; gas drawings)</h3>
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
          The base dimensions (OD and wall thickness) of a GI pipe are identical to an MS pipe of the same size. The hot-dip zinc coating adds a little weight on top of the bare MS pipe — typically about <strong className="text-orange-500">1% to 3%</strong> for IS 1239 pipes, depending on coating mass and wall thickness (thinner walls see a higher percentage).
        </p>
        <p className="mb-3">
          For weight estimation, you can use this calculator with the "GI (Galvanized Iron)" material option, which uses the same base density as MS (7850 kg/m³). For a closer estimate on GI pipe, add about 1–3% to the calculated MS weight. Remember that the actual weighbridge weight can still be above or below the theoretical value because of mill tolerances.
        </p>
        <p className="mb-3">
          GI pipes in India are graded as Light (A), Medium (B) and Heavy (C) class under IS 1239. Medium class is the most commonly stocked. Note that these classes are <em>not</em> the same as ASME schedules: for most sizes Medium is thinner than SCH 40, and Heavy is thinner than SCH 80 (e.g. 50 NB: Medium 3.6 mm vs SCH 40 3.91 mm; Heavy 4.5 mm vs SCH 80 5.54 mm). Heavy class is commonly specified for fire-fighting lines.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 4: Common Mistakes in Pipe Weight ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Common Mistakes in Pipe Weight Calculation</h2>
        <p className="mb-3">
          <strong className="text-slate-200">1. Confusing NB with OD:</strong> This is the most common error. A "2-inch pipe" does not have a 2-inch (50.8mm) outer diameter — its actual OD is 60.3mm. NB (Nominal Bore) is just a label, not a physical measurement. Always use the actual OD value from the standard tables when calculating weight. Using NB as OD will give you a completely wrong result.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">2. Using the wrong wall thickness:</strong> Wall thickness varies by schedule. A 4-inch pipe can have a wall thickness of 3.05mm (SCH 10) or 13.49mm (SCH 160) — the weight difference is massive. Always confirm the exact schedule before calculating. In India, if only &quot;MS pipe&quot; is written without a schedule, the IS 1239 Medium (B) class is usually meant — not SCH 40. Always confirm class or schedule on the purchase order.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">3. Ignoring manufacturing tolerances:</strong> Actual pipe weight can be above <em>or</em> below the theoretical value. IS 1239 permits a weight tolerance of −8% (Light) and −10% (Medium/Heavy); ASME/ASTM pipes also carry a weight tolerance (roughly ±10%, depending on the spec). For billing, rely on weighbridge weight and the mill test certificate.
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
              {([
                [20, 20, 1.5, 2.0, "Furniture, light frames"],
                [25, 25, 1.5, 2.0, "Window grills, racks"],
                [40, 40, 2.0, 3.0, "Gates, railing, small structures"],
                [50, 50, 2.5, 3.0, "Main gates, frames, columns"],
                [75, 75, 3.0, 4.0, "Structural columns, trusses"],
                [100, 50, 3.0, 4.0, "Beams, door frames, supports"],
                [100, 100, 4.0, 6.0, "Heavy structural, industrial"],
              ] as [number, number, number, number, string][]).map(([a, b, t1, t2, use], i) => (
                <tr key={i} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-mono font-bold">{a}×{b}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{t1.toFixed(1)} – {t2.toFixed(1)}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{rhsKgPerM(a, b, t1).toFixed(2)} – {rhsKgPerM(a, b, t2).toFixed(2)}</td>
                  <td className="px-3 py-2 text-slate-400">{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-slate-500 text-[12px]">
          Weights are for MS with rounded corners (outer radius ≈ 2t), which is how cold-formed tubes are actually made; the sharp-corner textbook formula gives 2–4% more. Box pipes in India are commonly available in 6-meter lengths (longer on order). Thickness below 2mm is considered light duty and is used for furniture and decorative work. For structural load-bearing applications, 3mm and above is recommended.
        </p>
      </SEOBlock>

      {/* <AD position="Below Pipe Content" size="incontent" /> */}

      {/* ── FAQ (expanded from 4 to 10) ── */}
      <FAQ items={[
        { q: "What is the weight of 2 inch MS pipe per meter?", a: "A 2-inch (50 NB, 60.3mm OD) MS pipe as per IS 1239 weighs 4.08 kg/m in Light (A) class, 5.03 kg/m in Medium (B) class and 6.19 kg/m in Heavy (C) class. A 6-meter Medium class length weighs about 30.2 kg. In ASME SCH 40 (3.91mm wall) the same size weighs 5.44 kg/m, and in SCH 80 (5.54mm) 7.48 kg/m." },
        { q: "What is the weight of 4 inch MS pipe per meter?", a: "A 4-inch (100 NB, 114.3mm OD) IS 1239 pipe weighs 9.75 kg/m (Light), 12.1 kg/m (Medium, 4.5mm wall) and 14.4 kg/m (Heavy, 5.4mm wall). In ASME SCH 40 (6.02mm wall) it weighs 16.07 kg/m, and in SCH 80 (8.56mm) 22.32 kg/m." },
        { q: "How do I calculate GI pipe weight?", a: "GI pipe has the same base dimensions as MS pipe. Calculate the weight using the MS formula, then add roughly 1–3% for the zinc coating. For example, a 2-inch Medium class MS pipe weighs 5.03 kg/m, so the GI version is about 5.1–5.2 kg/m. This calculator includes a GI material option for convenience." },
        { q: "What is the difference between NB and OD?", a: "NB (Nominal Bore) is a standard label (like '2 inch'), not an actual measurement. OD (Outer Diameter) is the real physical dimension. A 2-inch NB pipe has an OD of 60.3mm — not 2 inches (50.8mm). The NB designation is historical and does not correspond to any measured dimension of the pipe. Always use OD for weight calculation." },
        { q: "Does this calculator work for both seamless and welded pipes?", a: "Yes, the weight calculation formula applies to both seamless and ERW (welded) pipes of the same OD and wall thickness. Seamless pipes usually have a wider wall-thickness tolerance (ASTM A106 allows the wall to be up to 12.5% under nominal), so individual pieces can vary more — but for estimation purposes the theoretical weight is identical." },
        { q: "How to calculate rectangular / box pipe weight?", a: "For rectangular tubes, the formula is: Weight = [Width × Height − (Width − 2t)(Height − 2t)] × Length × Density. Switch to the 'Rectangular Tube' mode in this calculator, enter width, height, wall thickness, and length — the result is instant. For example, a 50×50×3mm MS square tube weighs about 4.43 kg/m with the sharp-corner formula, or about 4.25 kg/m allowing for the rounded corners of a real tube." },
        { q: "What is D²/162 formula and can I use it for pipes?", a: "D²/162 is a shortcut formula for solid round bars only — it gives the weight per meter of a solid MS rod. For hollow pipes, you must use the hollow cylinder formula: π/4 × (OD² − ID²) × L × ρ. Using D²/162 on a pipe will give an incorrect, much higher weight because it assumes the section is solid." },
        { q: "Why is the actual pipe weight different from the calculated weight?", a: "Mills work within permitted tolerances, so real pipes can weigh more or less than the chart value. IS 1239 allows a weight tolerance of −8% for Light class and −10% for Medium/Heavy class; ASTM/ASME pipe specs also carry a weight tolerance (roughly ±10% depending on the spec). Suppliers usually bill on actual weighbridge weight." },
        { q: "Which pipe class is used for plumbing and fire-fighting in India?", a: "Indian projects usually specify IS 1239 classes rather than ASME schedules. GI Medium (B) class is common for water supply, and Heavy (C) class is commonly specified for fire-fighting lines. Many new residential projects use CPVC/PPR instead of GI for internal plumbing. IS 1239 classes are not the same as SCH 40/80 — check the drawing or specification." },
        { q: "How to convert pipe weight from kg/m to kg/foot?", a: "Multiply the kg/m value by 0.3048 (since 1 foot = 0.3048 meters). For example, if a pipe weighs 5.44 kg/m, its weight per foot is 5.44 × 0.3048 = 1.66 kg/ft. This is useful when dealing with suppliers who quote in feet rather than meters." },
      ]} />
      
      <RelatedCalcs currentId="pipe" />
    </div>
  );
}