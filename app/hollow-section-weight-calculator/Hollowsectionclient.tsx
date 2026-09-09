"use client";
import React, { useState, useMemo } from "react";
import { MATERIALS, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, AD, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";

type HollowShape = "rectangular" | "square" | "circular";

export default function HollowSectionClient({ route }: { route: RouteData }) {
  const [shape, setShape] = useState<HollowShape>("rectangular");
  const [mat, setMat] = useState("Mild Steel (IS 2062)");
  const [pcs, setPcs] = useState("1");

  // Rectangular / Square inputs
  const [w, setW] = useState("80");
  const [h, setH] = useState("40");
  const [t, setT] = useState("3");
  const [len, setLen] = useState("6000");

  // Circular (CHS) inputs
  const [od, setOd] = useState("60.3");
  const [cwt, setCwt] = useState("3.91");
  const [clen, setClen] = useState("6000");

  // ── Validation ──
  const wNum = parseFloat(w);
  const isWError = w !== "" && (isNaN(wNum) || wNum <= 0);

  const hNum = parseFloat(h);
  const isHError = h !== "" && (isNaN(hNum) || hNum <= 0);

  const tNum = parseFloat(t);
  const isTError = t !== "" && (isNaN(tNum) || tNum <= 0 || tNum * 2 >= Math.min(wNum || 999, shape === "square" ? (wNum || 999) : (hNum || 999)));

  const lenNum = parseFloat(len);
  const isLenError = len !== "" && (isNaN(lenNum) || lenNum <= 0);

  const odNum = parseFloat(od);
  const isOdError = od !== "" && (isNaN(odNum) || odNum <= 0);

  const cwtNum = parseFloat(cwt);
  const isCwtError = cwt !== "" && (isNaN(cwtNum) || cwtNum <= 0 || cwtNum * 2 >= odNum);

  const clenNum = parseFloat(clen);
  const isClenError = clen !== "" && (isNaN(clenNum) || clenNum <= 0);

  const pcsNum = parseInt(pcs);
  const isPcsError = pcs !== "" && (isNaN(pcsNum) || pcsNum <= 0);

  // ── Weight Calculation ──
  const weight = useMemo(() => {
    const d = MATERIALS[mat]?.density || 7850;

    if (shape === "circular") {
      if (isOdError || isCwtError || isClenError || isPcsError) return 0;
      const O = odNum / 1000;
      const W = cwtNum / 1000;
      const L = clenNum / 1000;
      const I = O - 2 * W;
      if (I <= 0) return 0;
      return (Math.PI / 4) * (O * O - I * I) * L * d;
    }

    // Rectangular or Square
    if (isWError || isTError || isLenError || isPcsError) return 0;
    if (shape === "rectangular" && isHError) return 0;

    const W = wNum / 1000;
    const H = shape === "square" ? W : hNum / 1000;
    const T = tNum / 1000;
    const L = lenNum / 1000;

    if (W - 2 * T <= 0 || H - 2 * T <= 0) return 0;
    return (W * H - (W - 2 * T) * (H - 2 * T)) * L * d;
  }, [shape, wNum, hNum, tNum, lenNum, odNum, cwtNum, clenNum, mat, isWError, isHError, isTError, isLenError, isOdError, isCwtError, isClenError, isPcsError]);

  // ── Dynamic labels ──
  const shapeLabel = shape === "circular" ? "CHS (Circular)" : shape === "square" ? "SHS (Square)" : "RHS (Rectangular)";

  const currentInputs = shape === "circular"
    ? [{ label: "Outer Diameter", value: od, unit: "mm" }, { label: "Wall Thickness", value: cwt, unit: "mm" }, { label: "Length", value: clen, unit: "mm" }]
    : shape === "square"
    ? [{ label: "Side", value: w, unit: "mm" }, { label: "Wall Thickness", value: t, unit: "mm" }, { label: "Length", value: len, unit: "mm" }]
    : [{ label: "Width", value: w, unit: "mm" }, { label: "Height", value: h, unit: "mm" }, { label: "Wall Thickness", value: t, unit: "mm" }, { label: "Length", value: len, unit: "mm" }];

  const currentFormula = shape === "circular"
    ? "W = π/4 × (OD² − ID²) × L × ρ"
    : "W = [W×H − (W−2t)(H−2t)] × L × ρ";

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>

      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        {/* ── Shape Toggle ── */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {([
            { k: "rectangular" as const, l: "▭ RHS (Rectangular)" },
            { k: "square" as const, l: "◻ SHS (Square)" },
            { k: "circular" as const, l: "⊘ CHS (Circular)" },
          ]).map(s => (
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

        {/* ── Rectangular Inputs ── */}
        {shape === "rectangular" && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <Input label="Width" unit="mm" value={w} onChange={setW} error={isWError} errorMessage="Must be > 0" />
            <Input label="Height" unit="mm" value={h} onChange={setH} error={isHError} errorMessage="Must be > 0" />
            <Input label="Wall Thickness" unit="mm" value={t} onChange={setT} error={isTError} errorMessage="Invalid thickness" />
            <Input label="Length" unit="mm" value={len} onChange={setLen} error={isLenError} errorMessage="Must be > 0" />
            <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Must be > 0" />
          </div>
        )}

        {/* ── Square Inputs ── */}
        {shape === "square" && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <Input label="Side" unit="mm" value={w} onChange={setW} error={isWError} errorMessage="Must be > 0" />
            <Input label="Wall Thickness" unit="mm" value={t} onChange={setT} error={isTError} errorMessage="Invalid thickness" />
            <Input label="Length" unit="mm" value={len} onChange={setLen} error={isLenError} errorMessage="Must be > 0" />
            <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Must be > 0" />
          </div>
        )}

        {/* ── Circular (CHS) Inputs ── */}
        {shape === "circular" && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <Input label="Outer Diameter" unit="mm" value={od} onChange={setOd} info="OD" error={isOdError} errorMessage="Must be > 0" />
            <Input label="Wall Thickness" unit="mm" value={cwt} onChange={setCwt} info="WT" error={isCwtError} errorMessage="Invalid thickness" />
            <Input label="Length" unit="mm" value={clen} onChange={setClen} error={isClenError} errorMessage="Must be > 0" />
            <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Must be > 0" />
          </div>
        )}

        <Result
          weight={weight}
          pieces={pcsNum || 1}
          material={mat}
          calcType={`${shapeLabel} Hollow Section`}
          category="Hollow Section"
          inputs={currentInputs}
        />
        <Formula
          title={`${shapeLabel} Hollow Section Formula`}
          formula={currentFormula}
          vars={shape === "circular"
            ? [{ s: "OD", d: "Outer Diameter" }, { s: "ID", d: "OD − 2 × Wall Thickness" }, { s: "L", d: "Length in meters" }, { s: "ρ", d: "Density in kg/m³" }]
            : [{ s: "W", d: "Width" }, { s: "H", d: "Height (= Width for SHS)" }, { s: "t", d: "Wall Thickness" }, { s: "L", d: "Length in meters" }, { s: "ρ", d: "Density in kg/m³" }]
          }
        />
      </div>

      <AD position="Below Hollow Section Calculator" size="incontent" />

      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Hollow Section Weight Calculation</h2>
        <p>Hollow sections come in three standard shapes — RHS (Rectangular Hollow Section), SHS (Square Hollow Section), and CHS (Circular Hollow Section). The weight formula subtracts the inner void volume from the outer volume.</p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">RHS / SHS Formula</h3>
        <p>For rectangular and square tubes: <span className="text-sky-400 font-mono">Weight = [W × H − (W−2t)(H−2t)] × Length × Density</span>. This calculates the cross-sectional area of the metal only (excluding the hollow center), then multiplies by length and density.</p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">CHS Formula</h3>
        <p>For circular hollow sections (round pipes): <span className="text-sky-400 font-mono">Weight = π/4 × (OD² − ID²) × Length × Density</span>. This is mathematically identical to the standard pipe weight formula.</p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">Common RHS Sizes & Weights (MS, per meter)</h3>
        <table className="w-full border-collapse text-[12px] mt-2">
          <thead>
            <tr className="bg-slate-900">
              {["Size (mm)", "WT (mm)", "kg/m", "6m Weight"].map(hd => (
                <th key={hd} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{hd}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["40×20", "2.0", "1.43", "8.58"],
              ["40×40", "2.5", "2.89", "17.34"],
              ["50×25", "2.5", "2.73", "16.38"],
              ["50×50", "3.0", "4.25", "25.50"],
              ["60×40", "3.0", "4.25", "25.50"],
              ["80×40", "3.0", "5.29", "31.74"],
              ["80×80", "4.0", "9.22", "55.32"],
              ["100×50", "3.0", "6.71", "40.26"],
              ["100×100", "4.0", "11.77", "70.62"],
              ["120×60", "4.0", "10.49", "62.94"],
            ].map((row, i) => (
              <tr key={i} className="border-b border-slate-800">
                <td className="px-3 py-2 text-orange-500 font-mono font-bold">{row[0]}</td>
                <td className="px-3 py-2 text-slate-400 font-mono">{row[1]}</td>
                <td className="px-3 py-2 text-slate-300 font-mono">{row[2]}</td>
                <td className="px-3 py-2 text-green-400 font-mono">{row[3]} kg</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">When to Use Hollow Sections?</h3>
        <p>Hollow sections are widely used in structural frames, columns, trusses, handrails, gates, furniture frames, and greenhouse structures. SHS and RHS are preferred for their clean aesthetic and uniform strength in multiple directions. CHS is ideal for columns and fluid-carrying applications.</p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">IS 4923 Standard</h3>
        <p>In India, hollow steel sections for structural use are covered under <strong>IS 4923</strong>. This standard specifies dimensions, tolerances, and mechanical properties for hot-formed and cold-formed square and rectangular hollow sections manufactured by SAIL, JSW, Tata Steel, and others.</p>
      </SEOBlock>

      <FAQ
        items={[
          {
            q: "What is the difference between a hollow section and a pipe?",
            a: "Technically, CHS (Circular Hollow Section) and round pipe are the same shape. The difference is in the standard — pipes follow IS 1239/IS 3589 with NB (Nominal Bore) designation, while CHS follows IS 4923 with OD-based designation. RHS and SHS are exclusively hollow section standards.",
          },
          {
            q: "How to calculate box pipe weight?",
            a: "Box pipe (rectangular or square tube) weight = [Width × Height − (Width − 2×WT) × (Height − 2×WT)] × Length × Density. Select 'RHS' or 'SHS' above and enter your dimensions.",
          },
          {
            q: "What is 80×40×3mm tube weight per meter?",
            a: "An 80×40mm rectangular tube with 3mm wall thickness in Mild Steel weighs approximately 5.29 kg per meter. For a standard 6m length, total weight is about 31.74 kg.",
          },
          {
            q: "Is SHS stronger than RHS?",
            a: "SHS (square) has equal strength in both axes, making it ideal for columns. RHS (rectangular) has different strength in each axis — stronger along the longer side — making it better for beams and lintels where load is primarily in one direction.",
          },
          {
            q: "What wall thickness is available in India for hollow sections?",
            a: "Standard wall thicknesses in India range from 1.6mm to 8mm for cold-formed sections and up to 16mm for hot-formed sections. Common thicknesses are 2mm, 2.5mm, 3mm, 4mm, and 5mm.",
          },
          {
            q: "Can I use this for GI (galvanized) hollow sections?",
            a: "Yes, select 'GI (Galvanized Iron)' from the material dropdown. The base weight calculation is the same, but actual GI sections may weigh 2-5% more due to the zinc coating.",
          },
        ]}
      />

      <RelatedCalcs currentId="hollowsection" />
    </div>
  );
}