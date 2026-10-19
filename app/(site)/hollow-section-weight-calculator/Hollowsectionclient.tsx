"use client";
import React, { useState, useMemo } from "react";
import { MATERIALS, RouteData, rhsAreaMm2, rhsKgPerM } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";
import { BuyCta } from "@/components/buyctx";

type HollowShape = "rectangular" | "square" | "circular";

export default function HollowSectionClient({ route }: { route: RouteData }) {
  const [shape, setShape] = useState<HollowShape>("rectangular");
  const [mat, setMat] = useState("Mild Steel (IS 2062)");
  const [pcs, setPcs] = useState("1");

  const [w, setW] = useState("80");
  const [h, setH] = useState("40");
  const [t, setT] = useState("3");
  const [len, setLen] = useState("6000");

  const [sharp, setSharp] = useState(false); // false = rounded corners (as manufactured)
  const [od, setOd] = useState("60.3");
  const [cwt, setCwt] = useState("3.6");
  const [clen, setClen] = useState("6000");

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
    if (isWError || isTError || isLenError || isPcsError) return 0;
    if (shape === "rectangular" && isHError) return 0;
    const H = shape === "square" ? wNum : hNum;
    const areaM2 = rhsAreaMm2(wNum, H, tNum, !sharp) / 1e6;
    return areaM2 * (lenNum / 1000) * d;
  }, [shape, wNum, hNum, tNum, lenNum, odNum, cwtNum, clenNum, mat, sharp, isWError, isHError, isTError, isLenError, isOdError, isCwtError, isClenError, isPcsError]);

  const shapeLabel = shape === "circular" ? "CHS (Circular)" : shape === "square" ? "SHS (Square)" : "RHS (Rectangular)";

  const currentInputs = shape === "circular"
    ? [{ label: "Outer Diameter", value: od, unit: "mm" }, { label: "Wall Thickness", value: cwt, unit: "mm" }, { label: "Length", value: clen, unit: "mm" }]
    : shape === "square"
    ? [{ label: "Side", value: w, unit: "mm" }, { label: "Wall Thickness", value: t, unit: "mm" }, { label: "Length", value: len, unit: "mm" }]
    : [{ label: "Width", value: w, unit: "mm" }, { label: "Height", value: h, unit: "mm" }, { label: "Wall Thickness", value: t, unit: "mm" }, { label: "Length", value: len, unit: "mm" }];

  const currentFormula = shape === "circular"
    ? "W = π/4 × (OD² − ID²) × L × ρ"
    : sharp
    ? "W = [W×H − (W−2t)(H−2t)] × L × ρ"
    : "W = {[W×H − (W−2t)(H−2t)] − k(4−π)t²} × L × ρ";

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>

      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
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

        {shape === "rectangular" && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <Input label="Width" unit="mm" value={w} onChange={setW} error={isWError} errorMessage="Must be > 0" />
            <Input label="Height" unit="mm" value={h} onChange={setH} error={isHError} errorMessage="Must be > 0" />
            <Input label="Wall Thickness" unit="mm" value={t} onChange={setT} error={isTError} errorMessage="Invalid thickness" />
            <Input label="Length" unit="mm" value={len} onChange={setLen} error={isLenError} errorMessage="Must be > 0" />
            <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Must be > 0" />
          </div>
        )}

        {shape === "square" && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <Input label="Side" unit="mm" value={w} onChange={setW} error={isWError} errorMessage="Must be > 0" />
            <Input label="Wall Thickness" unit="mm" value={t} onChange={setT} error={isTError} errorMessage="Invalid thickness" />
            <Input label="Length" unit="mm" value={len} onChange={setLen} error={isLenError} errorMessage="Must be > 0" />
            <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Must be > 0" />
          </div>
        )}

        {shape !== "circular" && (
          <label className="flex items-center gap-2 mt-3 text-[12px] text-slate-400 cursor-pointer select-none">
            <input type="checkbox" checked={sharp} onChange={e => setSharp(e.target.checked)} />
            Sharp corners (textbook formula) — untick for real cold-formed tubes with rounded corners
          </label>
        )}

        {shape === "circular" && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <Input label="Outer Diameter" unit="mm" value={od} onChange={setOd} info="OD" error={isOdError} errorMessage="Must be > 0" />
            <Input label="Wall Thickness" unit="mm" value={cwt} onChange={setCwt} info="WT" error={isCwtError} errorMessage="Invalid thickness" />
            <Input label="Length" unit="mm" value={clen} onChange={setClen} error={isClenError} errorMessage="Must be > 0" />
            <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Must be > 0" />
          </div>
        )}

        <Result weight={weight} pieces={pcsNum || 1} material={mat}
          calcType={`${shapeLabel} Hollow Section`} category="Hollow Section" inputs={currentInputs} />
        <Formula title={`${shapeLabel} Hollow Section Formula`} formula={currentFormula}
          vars={shape === "circular"
            ? [{ s: "OD", d: "Outer Diameter" }, { s: "ID", d: "OD − 2 × Wall Thickness" }, { s: "L", d: "Length in meters" }, { s: "ρ", d: "Density in kg/m³" }]
            : [{ s: "W", d: "Width" }, { s: "H", d: "Height (= Width for SHS)" }, { s: "t", d: "Wall Thickness" }, ...(sharp ? [] : [{ s: "k", d: "3 (t≤6), 4 (t≤10), 5 (t>10) — corner radius allowance" }]), { s: "L", d: "Length in meters" }, { s: "ρ", d: "Density in kg/m³" }]
          }
        />
        <BuyCta requirement="Square Hollow (SHS)"/>
      </div>

      {/* <AD position="Below Hollow Section Calculator" size="incontent" /> */}

      {/* ── SEO BLOCK 1: Formulas ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Hollow Section Weight Calculation — RHS, SHS & CHS</h2>
        <p>Hollow sections come in three standard shapes — RHS (Rectangular Hollow Section), SHS (Square Hollow Section), and CHS (Circular Hollow Section). The weight formula subtracts the inner void volume from the outer volume.</p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">RHS / SHS Formula</h3>
        <p>For rectangular and square tubes: <span className="text-sky-400 font-mono">Weight = [W × H − (W−2t)(H−2t)] × Length × Density</span>. This calculates the cross-sectional area of the metal only (excluding the hollow center), then multiplies by length and density.</p>
        <p className="mt-3">Real cold-formed tubes have rounded corners (outer radius about 2× wall thickness for walls up to 6mm, per the EN 10219-2 convention), which removes a little material. This calculator subtracts that corner allowance by default: <span className="text-sky-400 font-mono">k × (4 − π) × t²</span> with k = 3 for t ≤ 6mm. The sharp-corner result is typically 2–4% higher — tick &quot;Sharp corners&quot; if your textbook or tender uses that formula.</p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">CHS Formula</h3>
        <p>For circular hollow sections (round pipes): <span className="text-sky-400 font-mono">Weight = π/4 × (OD² − ID²) × Length × Density</span>. This is mathematically identical to the standard pipe weight formula.</p>
      </SEOBlock>

      {/* ── SEO BLOCK 2: RHS Weight Chart ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">RHS (Rectangular Hollow Section) Weight Chart — Mild Steel</h2>
        <p className="mb-3">
          Rectangular hollow sections are the most versatile structural tubes in the Indian market. They are used for gate frames, door frames, trusses, and general fabrication. Below are the most commonly available RHS sizes with their weight per meter and per 6-meter length.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Size (mm)", "WT (mm)", "kg/m", "6m Weight (kg)"].map(hd => (
                  <th key={hd} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{hd}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {([
                [40, 20, 2.0], [40, 25, 2.0], [50, 25, 2.5], [60, 40, 2.5], [60, 40, 3.0],
                [80, 40, 2.5], [80, 40, 3.0], [100, 50, 3.0], [100, 50, 4.0],
                [120, 60, 3.0], [120, 60, 4.0], [150, 75, 4.0],
              ] as [number, number, number][]).map(([a, b, t], i) => {
                const kgm = rhsKgPerM(a, b, t);
                return (
                  <tr key={i} className="border-b border-slate-800">
                    <td className="px-3 py-2 text-orange-500 font-mono font-bold">{a}×{b}</td>
                    <td className="px-3 py-2 text-slate-400 font-mono">{t.toFixed(1)}</td>
                    <td className="px-3 py-2 text-slate-300 font-mono">{kgm.toFixed(2)}</td>
                    <td className="px-3 py-2 text-green-400 font-mono">{(kgm * 6).toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </SEOBlock>

      {/* ── SEO BLOCK 3: SHS Weight Chart ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">SHS (Square Hollow Section) Weight Chart — Mild Steel</h2>
        <p className="mb-3">
          Square hollow sections provide equal strength in both axes, making them ideal for columns, posts, and frames where load can come from any direction. They are commonly referred to as "square pipes" or "box pipes" in the Indian market.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Size (mm)", "WT (mm)", "kg/m", "6m Weight (kg)", "Common Use"].map(hd => (
                  <th key={hd} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{hd}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {([
                [20, 1.5, "Furniture, light frames"], [25, 2.0, "Window grills, racks"],
                [30, 2.0, "Small gates, frames"], [40, 2.5, "Gates, railing"],
                [50, 3.0, "Main gates, columns"], [60, 3.0, "Structural frames"],
                [75, 4.0, "Columns, trusses"], [80, 4.0, "Heavy structural"],
                [100, 4.0, "Industrial columns"], [100, 6.0, "Heavy load-bearing"],
              ] as [number, number, string][]).map(([a, t, use], i) => {
                const kgm = rhsKgPerM(a, a, t);
                return (
                  <tr key={i} className="border-b border-slate-800">
                    <td className="px-3 py-2 text-orange-500 font-mono font-bold">{a}×{a}</td>
                    <td className="px-3 py-2 text-slate-400 font-mono">{t.toFixed(1)}</td>
                    <td className="px-3 py-2 text-slate-300 font-mono">{kgm.toFixed(2)}</td>
                    <td className="px-3 py-2 text-green-400 font-mono">{(kgm * 6).toFixed(2)}</td>
                    <td className="px-3 py-2 text-slate-400">{use}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-slate-500 text-[12px]">
          RHS and SHS values above are calculated for MS with rounded corners (outer radius ≈ 2t). Manufacturer
          catalogues (APL Apollo, Tata Structura, Jindal) may differ by 1–3% because of their actual corner radius — use the mill chart for billing.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 4: RHS vs SHS vs CHS ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">RHS vs SHS vs CHS — Which Hollow Section to Use?</h2>
        <p className="mb-3">
          Choosing the right type of hollow section depends on the structural requirement, aesthetic preference, and the direction of load application. Here is a practical comparison:
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Property", "RHS (Rectangular)", "SHS (Square)", "CHS (Circular)"].map(hd => (
                  <th key={hd} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{hd}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Strength", "Higher in one axis", "Equal in both axes", "Equal in all directions"],
                ["Best for", "Beams, lintels, door frames", "Columns, posts, frames", "Columns, fluid lines, handrails"],
                ["Welding ease", "Easy — flat surfaces", "Easy — flat surfaces", "Harder — curved surface"],
                ["Bolting ease", "Easy — flat faces for bolts", "Easy — flat faces", "Requires saddle clamps"],
                ["Aesthetic", "Modern, rectangular profile", "Clean, symmetric", "Classic, tubular look"],
                ["IS Standard", "IS 4923", "IS 4923", "IS 1161 (structural) / IS 1239 (pipes)"],
                ["Cost", "Standard", "Standard", "Slightly higher for structural grade"],
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-slate-400 font-bold">{row[0]}</td>
                  <td className="px-3 py-2 text-slate-300">{row[1]}</td>
                  <td className="px-3 py-2 text-slate-300">{row[2]}</td>
                  <td className="px-3 py-2 text-slate-300">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-slate-500 text-[12px]">
          For most gate and grill fabrication in India, RHS (60×40, 80×40) is the standard choice. For columns and vertical posts, SHS (50×50, 75×75) is preferred. CHS is used when a tubular aesthetic is desired (handrails, furniture, scaffolding) or for fluid-carrying applications.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 5: IS 4923 & Manufacturing ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">IS 4923 — Indian Standard for Hollow Steel Sections</h2>
        <p className="mb-3">
          In India, hollow steel sections for structural use are covered under <strong className="text-slate-200">IS 4923</strong> (Hollow Steel Sections for Structural Use — Specification). This standard specifies the dimensions, tolerances, mechanical properties, and testing requirements for square and rectangular hollow sections. Circular hollow sections for structural use are covered separately under <strong className="text-slate-200">IS 1161</strong>.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Cold-formed sections</strong> are made by bending flat steel strip into shape and welding the seam (ERW process). They are available in thinner walls (1.6mm–6mm) and are more economical for light to medium structural use. Cold-formed sections have rounded corners — the outer corner radius is typically around 2× the wall thickness for thin walls. This is by far the most common type in the Indian market.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Hot-finished sections</strong> are formed (or re-formed) at high temperature. They have tighter corners, more uniform properties and are used mainly for heavier walls and demanding structural work. In India they are less common than cold-formed tubes and are often imported or supplied on order — check availability before specifying.
        </p>
        <p className="mb-3">
          The weight values in this calculator are based on nominal dimensions. Actual weight can differ by a few percent because of thickness tolerance, actual corner radius and the weld bead — check the mill certificate or weighbridge for billing.
        </p>
      </SEOBlock>

      {/* <AD position="Below Hollow Section Content" size="incontent" /> */}

      {/* ── FAQ (expanded from 6 to 12) ── */}
      <FAQ
        items={[
          {
            q: "What is the difference between a hollow section and a pipe?",
            a: "Technically, CHS (Circular Hollow Section) and round pipe are the same shape. The difference is in the standard — pipes follow IS 1239/IS 3589 with NB (Nominal Bore) designation for fluid service, while structural CHS follows IS 1161 with OD × thickness designation. SHS and RHS (IS 4923) are purely structural sections.",
          },
          {
            q: "How to calculate box pipe weight?",
            a: "Box pipe (rectangular or square tube) weight = [Width × Height − (Width − 2×WT) × (Height − 2×WT)] × Length × Density. Select 'RHS' or 'SHS' above and enter your dimensions. For example, a 50×50×3mm MS box pipe weighs about 4.25 kg per meter with rounded corners (4.43 kg/m by the sharp-corner formula).",
          },
          {
            q: "What is 80×40×3mm tube weight per meter?",
            a: "An 80×40mm rectangular tube with 3mm wall thickness in Mild Steel weighs about 5.19 kg per meter allowing for rounded corners (5.37 kg/m by the sharp-corner formula). A standard 6m length weighs about 31.1 kg.",
          },
          {
            q: "What is 50×50×3mm square tube weight per meter?",
            a: "A 50×50mm square tube with 3mm wall thickness in Mild Steel weighs about 4.25 kg per meter (rounded corners; 4.43 kg/m by the sharp-corner formula). A 6-meter length weighs about 25.5 kg. This is one of the most commonly used sizes for gates and frames in India.",
          },
          {
            q: "Is SHS stronger than RHS?",
            a: "SHS (square) has equal strength in both axes, making it ideal for columns where load can come from any direction. RHS (rectangular) has different strength in each axis — stronger along the longer side — making it better for beams and lintels where load is primarily in one direction. Neither is universally 'stronger' — it depends on the application.",
          },
          {
            q: "What wall thickness is available in India for hollow sections?",
            a: "Commonly stocked cold-formed tubes in India range from about 1.2–1.6mm up to 6–8mm wall; heavier walls are available from select mills on order. Common thicknesses are 2mm, 2.5mm, 3mm, 4mm, and 5mm. For structural applications, minimum 3mm is recommended.",
          },
          {
            q: "Can I use this for GI (galvanized) hollow sections?",
            a: "Yes, select 'GI (Galvanized Iron)' from the material dropdown. The base weight calculation is the same. Actual GI hollow sections weigh a little more because of the zinc coating — a few percent, with thin walls seeing the larger percentage. GI hollow sections are commonly used for outdoor applications like fencing, greenhouse frames, and carports.",
          },
          {
            q: "What is the standard length of hollow sections in India?",
            a: "Standard supply length is 6 meters for most sizes. Longer lengths (for example 12m) are available from major mills on request. Custom lengths may be available on bulk orders from mills.",
          },
          {
            q: "How is hollow section weight different from solid bar weight?",
            a: "A hollow section is significantly lighter than a solid bar of the same outer dimension. For example, a 50×50×3mm SHS weighs 4.25 kg/m, while a 50mm solid square bar weighs 19.63 kg/m — the solid bar is about 4.5 times heavier. Hollow sections provide much better strength-to-weight ratio for structural applications.",
          },
          {
            q: "What is the difference between cold-formed and hot-formed hollow sections?",
            a: "Cold-formed sections are made by roll-forming steel strip and welding the seam (ERW); they have rounded corners and are the economical, widely stocked option. Hot-finished sections are formed at high temperature, have tighter corners and more uniform properties, and are used for heavier walls and demanding structural work — they are less commonly stocked in India.",
          },
          {
            q: "Which brands manufacture hollow sections in India?",
            a: "Well-known manufacturers include APL Apollo (one of the largest structural tube makers in India), Tata Steel (Tata Structura), Jindal, Surya Roshni and Hi-Tech Pipes. Availability of sizes varies by region — check with local stockists.",
          },
          {
            q: "Can I use hollow sections as structural columns?",
            a: "Yes, SHS and CHS are excellent for columns because they have equal strength in all directions and resist buckling effectively. IS 800:2007 (general construction in steel) covers the design of hollow section members. For load-bearing columns, use minimum 3mm wall thickness and consult a structural engineer for sizing.",
          },
        ]}
      />

      <RelatedCalcs currentId="hollowsection" />
    </div>
  );
}