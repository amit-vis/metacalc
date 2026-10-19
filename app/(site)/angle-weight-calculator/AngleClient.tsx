"use client";
import React, { useState, useMemo } from "react";
import { ANGLE_SIZES, UNEQUAL_ANGLE_SIZES, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, SEOBlock, RelatedCalcs, FAQ } from "@/components/ui";
import { BuyCta } from "@/components/buyctx";

export default function AngleClient({ route }: { route: RouteData }) {
  const [kind, setKind] = useState<"equal" | "unequal">("equal");
  const [size, setSize] = useState("50x50x5");
  const table = kind === "equal" ? ANGLE_SIZES : UNEQUAL_ANGLE_SIZES;
  const switchKind = (k: "equal" | "unequal") => {
    setKind(k);
    setSize(k === "equal" ? "50x50x5" : "75x50x6");
  };
  const [len, setLen] = useState("6000"); 
  const [pcs, setPcs] = useState("1");

  const lenNum = parseFloat(len);
  const isLenError = len !== "" && (isNaN(lenNum) || lenNum <= 0);
  const pcsNum = parseInt(pcs);
  const isPcsError = pcs !== "" && (isNaN(pcsNum) || pcsNum <= 0);
  
  const weight = useMemo(() => { 
    const wt = table[size];
    if (!wt || isLenError || isPcsError) return 0;
    return wt * (lenNum / 1000);
  }, [table, size, lenNum, isLenError, isPcsError]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>
      
      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <div className="flex gap-2 mb-3">
          {([["equal", "∟ Equal Angle"], ["unequal", "∟ Unequal Angle"]] as const).map(([k, l]) => (
            <button key={k} onClick={() => switchKind(k)}
              className="px-4 py-2 rounded-lg text-sm font-semibold"
              style={{ background: kind === k ? "#f97316" : "#1e293b", color: kind === k ? "#000" : "#94a3b8", border: `1.5px solid ${kind === k ? "#f97316" : "#334155"}` }}>
              {l}
            </button>
          ))}
        </div>
        <Select label="Standard Size" value={size} onChange={setSize} options={Object.keys(table).map(k => ({value:k, label:`${k.replace(/x/g, "×")} mm — ${table[k]} kg/m`}))} />
        <div className="grid grid-cols-2 gap-3 mt-3">
          <Input label="Length" unit="mm" value={len} onChange={setLen} 
            error={isLenError}
            errorMessage="Length must be greater than 0"
          />
          <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Qty must be > 0" />
        </div>
        <Result weight={weight} pieces={parseInt(pcs)||1} material="Mild Steel (IS 2062)"
          calcType={kind === "equal" ? "MS Angle (Equal)" : "MS Angle (Unequal)"}
          category="Structural"
          inputs={[{ label: "Size", value: size, unit: "mm" }, { label: "Length", value: len, unit: "mm" }]}
        />
        <BuyCta requirement={kind === "equal"? "MS Equal Angle (ISA)" : "MS Unequal Angle"}/>
        <Formula title="Angle Weight" formula="W = Unit Weight (kg/m) × Length (m)" vars={[{s:"Ref",d:"IS 808 nominal unit weight"},{s:"Approx.",d:"(A + B − t) × t × 0.00785 kg/m"}]} />
      </div>

      {/* <AD position="Below Angle Calculator" size="incontent" /> */}

      {/* ── SEO BLOCK 1: How angle weight is calculated ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">How MS Angle Weight Is Calculated</h2>
        <p className="mb-3">
          Structural steel angles cannot be weighed accurately using simple width × thickness × length formulas. 
          Unlike flat bars, rolled angles have a curved inner root radius at the junction of the two legs and 
          rounded toes at the outer edges. These curves add material that the simple formula (A + B − t) × t × 0.00785 
          misses, so the formula usually comes out about 1–3% lower than the IS 808 table value 
          (e.g. 50×50×6: 4.42 kg/m by formula vs 4.5 kg/m in the table).
        </p>
        <p className="mb-3">
          This calculator uses the nominal unit weight per metre as listed in IS 808 (Dimensions for Hot Rolled 
          Steel Beam, Column, Channel and Angle Sections). Select the angle size, enter the length in mm, and the 
          tool multiplies the unit weight by the length to give the total weight in kg.
        </p>
        <p className="mb-4">
          Both equal angles (both legs the same width) and unequal angles (e.g. 75×50×6) are supported — use the 
          toggle above. The designation "50×50×5" means both legs are 50mm wide and the thickness is 5mm. 
          (IS 808:2021 designates angles by leg sizes and thickness; the older &quot;ISA&quot; prefix is still widely used in trade.) Standard 
          supply lengths are 6 metres and 12 metres, though custom cutting is available from most stockists.
        </p>

        <h3 className="text-slate-300 text-[14px] font-bold mb-2">Worked Example — 50×50×6 Angle, 12m Length, 20 Pieces</h3>
        <p className="mb-2">
          For a roof truss fabrication job requiring 20 pieces of 50×50×6 angle at 12 metres each:
        </p>
        <ul className="list-disc list-inside text-slate-400 text-[13px] mb-4 space-y-1">
          <li>Unit weight of 50×50×6 (IS 808) = 4.5 kg/m</li>
          <li>Weight per 12m piece = 4.5 × 12 = 54.0 kg</li>
          <li>Total weight for 20 pieces = 54.0 × 20 = <span className="text-green-400 font-bold">1,080 kg (1.08 tonnes)</span></li>
        </ul>
        <p className="text-slate-400 text-[13px]">
          When ordering, add 3–5% extra for cutting waste, end trims, and manufacturing tolerance — approximately 
          about 1.11 to 1.13 tonnes for this example.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 2: Full weight chart ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">IS 808 Angle Weight Chart — Equal &amp; Unequal</h2>
        <p className="mb-3">
          Commonly stocked equal angles from 25×25 to 200×200 and unequal angles from 40×25 to 200×150, with weight 
          per metre, weight per standard length, and pieces per tonne. The table follows the toggle above.
        </p>
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="bg-slate-900">
              {["Size (mm)", "Thickness", "kg/m", "6m Piece (kg)", "12m Piece (kg)", "Pieces/Tonne (12m)"].map(h => (
                <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(table).map(([k, v]) => {
              const parts = k.split("x");
              const thickness = parts[2] || "—";
              const per12m = v * 12;
              const pcsPerTonne = Math.floor(1000 / per12m);
              return (
                <tr key={k} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-mono font-bold">{parts[0]}×{parts[1]}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{thickness} mm</td>
                  <td className="px-3 py-2 text-green-400 font-mono font-bold">{v}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{(v * 6).toFixed(1)}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{per12m.toFixed(1)}</td>
                  <td className="px-3 py-2 text-slate-400 font-mono">{pcsPerTonne}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-3 text-slate-500 text-[12px]">
          Source: IS 808 nominal weights, cross-checked with a Sept 2026 stockist chart (steeltube.co.in). Values 
          are rounded to 0.1 kg/m. Actual weights vary within the rolling tolerances of IS 1852.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 3: Applications ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Common Applications of MS Angles</h2>
        <p className="mb-3">
          In roof trusses, angles form the top chord, bottom chord, and diagonal web members. A typical Pratt or 
          Howe truss for a 15m span industrial shed uses ISA 65×65×6 to ISA 100×100×8 depending on loading. 
          The angles are connected using gusset plates and bolts or welds at each node.
        </p>
        <p className="mb-3">
          In building frames, angles serve as bracing members (cross bracing or K-bracing) that resist lateral forces 
          from wind and seismic loads. Tower structures — transmission line towers, telecom towers, and observation 
          towers — are almost entirely built from angle sections because they can be easily bolted at various orientations.
        </p>
        <p className="mb-3">
          Smaller angles (25×25 to 40×40) are commonly used for window grills, gate frames, furniture fabrication, 
          and shelf brackets. Medium angles (50×50 to 75×75) suit door frames, staircase stringers, and platform 
          railings. Larger angles (100×100 and above) are heavy structural members used in trusses, crane gantry 
          bracings, and industrial plant structures.
        </p>
      </SEOBlock>

      {/* ── FAQ ── */}
      <FAQ
        items={[
          { 
            q: "What does '50x50x5' mean in an angle size?", 
            a: "It means the angle has two equal legs of 50mm width each and a uniform thickness of 5mm. In IS 808 notation, this is designated as ISA 50×50×5. The '×5' refers to thickness — angles are L-shaped, not three-dimensional boxes." 
          },
          { 
            q: "What is the weight of a 50×50×5 angle per metre?", 
            a: "ISA 50×50×5 has a nominal weight of about 3.8 kg/m as per IS 808. A 6 metre piece weighs about 22.8 kg and a 12 metre piece about 45.6 kg, so roughly 21 pieces of 12m length make one tonne." 
          },
          {
            q: "What is the weight of a 75×75×6 angle?",
            a: "ISA 75×75×6 weighs about 6.8 kg/m. A 6m piece weighs about 40.8 kg and a 12m piece about 81.6 kg. This size is commonly used for bracings and medium-span truss members."
          },
          { 
            q: "Are unequal angles supported in this calculator?", 
            a: "Yes. Switch to 'Unequal Angle' and pick a size such as 75×50×6 (5.6 kg/m). For a size that is not listed, you can approximate: (Leg1 + Leg2 − Thickness) × Thickness × 0.00785 kg/m (dimensions in mm) — this is usually 1–3% below the IS 808 value because it ignores the root radius." 
          },
          { 
            q: "Why use IS 808 standard weights instead of a volume formula?", 
            a: "Rolled angles have a curved inner root radius and rounded toes. A simple L-shaped formula treats the section as two rectangles meeting at a sharp corner, which usually comes out 1–3% lower than the IS 808 value. IS 808 values account for the actual rolled geometry." 
          },
          {
            q: "How do I convert angle weight from per metre to per foot?",
            a: "Multiply the kg/m value by 0.3048. For example, 50×50×5 angle weighs 3.8 kg/m × 0.3048 ≈ 1.16 kg/ft. Standard supply in India is in metres, but per-foot calculation is useful for export orders and certain international specifications."
          },
          {
            q: "Is the weight different for stainless steel angles?",
            a: "Yes, slightly. Mild steel has a density of 7,850 kg/m³ while SS 304 is 7,930 kg/m³ — about 1% higher. Note that stainless angles are usually made to different (often sharper-cornered) profiles than IS 808, so treat this as an estimate. IS 808 values are for carbon steel only. To estimate SS weight, multiply the IS 808 value by 7930/7850 = 1.0102."
          },
          {
            q: "How many pieces of 50×50×5 angle fit in one tonne?",
            a: "At 12m length: weight per piece = 3.8 × 12 = 45.6 kg, so about 21–22 pieces per tonne (21.9). At 6m length: 3.8 × 6 = 22.8 kg per piece, so about 43–44 pieces per tonne. This conversion is essential for procurement and transport planning."
          },
        ]}
      />

      <RelatedCalcs currentId="angle" />
    </div>
  );
}