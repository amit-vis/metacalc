"use client";
import React, { useState, useMemo } from "react";
import { TMT_SIZES, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";
import { BuyCta } from "@/components/buyctx";

export default function TMTBarClient({ route }: { route: RouteData }) {
  const [dia, setDia] = useState("12");
  const [len, setLen] = useState("12000");
  const [pcs, setPcs] = useState("1");

  const diaNum = parseFloat(dia);
  const isDiaError = dia !== "" && (isNaN(diaNum) || diaNum <= 0);

  const lenNum = parseFloat(len);
  const isLenError = len !== "" && (isNaN(lenNum) || lenNum <= 0);

  const pcsNum = parseInt(pcs);
  const isPcsError = pcs !== "" && (isNaN(pcsNum) || pcsNum <= 0);

  const selectedSize = TMT_SIZES[dia];

  const weight = useMemo(() => {
    if (isDiaError || isLenError || isPcsError) return 0;
    if (selectedSize) {
      return selectedSize.kgPerM * (lenNum / 1000);
    }
    const D = diaNum;
    const L = lenNum / 1000;
    return (D * D / 162.2) * L;
  }, [diaNum, lenNum, isDiaError, isLenError, isPcsError, selectedSize]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-400 text-[13px] mb-4">{route.subtitle}</p>

      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <Select
          label="TMT Bar Diameter"
          value={dia}
          onChange={setDia}
          options={Object.keys(TMT_SIZES).map(k => ({
            value: k,
            label: `${k} mm — ${TMT_SIZES[k].kgPerM} kg/m`
          }))}
        />

        <div className="grid grid-cols-2 gap-3 mt-3">
          <Input label="Length" unit="mm" value={len} onChange={setLen} error={isLenError} errorMessage="Length must be greater than 0" />
          <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Qty must be > 0" />
        </div>

        <Result weight={weight} pieces={pcsNum || 1} material="Mild Steel (IS 2062)"
          calcType="TMT Bar" category="Bar / Rod"
          inputs={[
            { label: "Diameter", value: dia, unit: "mm" },
            { label: "Length", value: len, unit: "mm" },
          ]}
        />
        <Formula title="TMT Bar Formula (D²/162)" formula="W = (D² / 162) × Length (m)"
          vars={[
            { s: "D", d: "Diameter in mm" },
            { s: "162", d: "= 10⁶ ÷ (π/4 × 7850), rounded from 162.2" },
            { s: "W", d: "Weight in kg" },
          ]}
        />
        <BuyCta requirement="TMT Bar / Rebar (Fe 500 / 550D)"/>
      </div>

      {/* <AD position="Below TMT Calculator" size="incontent" /> */}

      {/* ── SEO BLOCK 1: Weight Chart (existing, improved) ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">TMT Bar Weight Chart — IS 1786</h2>
        <p className="mb-3">
          TMT (Thermo Mechanically Treated) bars are the standard reinforcement steel used in all RCC construction in India.
          This calculator uses the IS 1786 nominal mass per metre values, which are based on D²/162.2 (steel density 7850 kg/m³). Actual bars are accepted within the IS 1786 mass tolerance — commonly cited as about ±7% up to 10mm, ±5% for 12–16mm and ±3% for 20mm and above (check the current standard for exact limits).
        </p>
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="bg-slate-900">
              {["Dia (mm)", "kg/m", "Per 12m Bar (kg)", "Bars per Ton"].map(h => (
                <th key={h} className="px-3 py-2 text-left text-slate-400 border-b border-slate-800">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(TMT_SIZES).map(([k, v]) => (
              <tr key={k} className="border-b border-slate-800">
                <td className="px-3 py-2 text-orange-500 font-mono font-bold">{k}</td>
                <td className="px-3 py-2 text-slate-300 font-mono">{v.kgPerM}</td>
                <td className="px-3 py-2 text-slate-300 font-mono">{(v.kgPerM * 12).toFixed(2)} kg</td>
                <td className="px-3 py-2 text-green-400 font-mono">{Math.floor(1000 / (v.kgPerM * 12))}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">TMT Bar Grade Comparison</h3>
        <p>
          IS 1786 covers grades Fe 415, Fe 415D, Fe 500, Fe 500D, Fe 550, Fe 550D and Fe 600 (plus S-grades). The grade number indicates the minimum yield
          strength in MPa. Fe 500D is the most commonly used grade in India for residential and commercial construction.
          All grades have the same density and therefore the same weight — the grade only affects strength, not mass.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 2: TMT Bar Grades Explained ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">TMT Bar Grades — Fe 415, Fe 500, Fe 500D, Fe 550D Explained</h2>
        <p className="mb-3">
          The grade number on a TMT bar indicates its minimum yield strength in MPa (Mega Pascals). Higher grade means the bar can withstand more tensile force before it permanently deforms. Here is a comparison of all grades used in India:
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Grade", "Yield Strength", "Elongation", "Best For"].map(h =>
                  <th key={h} className="px-3 py-2 text-left text-slate-400 border-b border-slate-800">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {[
                ["Fe 415", "≥ 415 MPa", "≥ 14.5%", "Older / legacy designs, low-rise"],
                ["Fe 415D", "≥ 415 MPa", "≥ 18%", "Where extra ductility is specified"],
                ["Fe 500", "≥ 500 MPa", "≥ 12%", "General RCC work"],
                ["Fe 500D", "≥ 500 MPa", "≥ 16%", "Earthquake zones, residential (most popular)"],
                ["Fe 550D", "≥ 550 MPa", "≥ 14.5%", "High-rise, infrastructure, heavy loads"],
                ["Fe 600", "≥ 600 MPa", "≥ 10%", "Special high-strength applications"],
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
        <p className="mt-3">
          The "D" in Fe 500D and Fe 550D stands for "Ductility." These grades have higher elongation, meaning they can bend more before breaking — critical in earthquake-prone zones (Seismic Zones III, IV, V in India). Fe 500D is now the default specification for most residential and commercial construction projects.
        </p>
        <p className="mt-3">
          <strong className="text-slate-200">Important:</strong> All grades weigh the same for the same diameter. A 12mm Fe 500D bar has the same nominal mass as a 12mm Fe 415 bar — 0.888 kg/m. The grade affects strength and ductility, not weight.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 3: TMT Bar Size Selection for Construction ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Which TMT Bar Size to Use? — Construction Guide</h2>
        <p className="mb-3">
          Selecting the correct TMT bar diameter depends on the structural element being reinforced. Using too thin a bar reduces load capacity, while using too thick a bar wastes material and increases cost. Here is a practical guide based on common Indian construction practice:
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Structural Element", "Main Bar", "Stirrup / Ring", "Notes"].map(h =>
                  <th key={h} className="px-3 py-2 text-left text-slate-400 border-b border-slate-800">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {[
                ["Slab (residential)", "8mm – 12mm", "—", "Spacing 150–200mm c/c, both ways"],
                ["Beam", "12mm – 20mm", "8mm stirrups", "Min 2 bars top + 2 bottom"],
                ["Column (residential)", "12mm – 16mm", "8mm rings", "Min 4 bars, rings @ 150–200mm"],
                ["Column (commercial)", "16mm – 25mm", "8mm – 10mm", "Min 6 bars for large columns"],
                ["Footing / Foundation", "12mm – 16mm", "—", "Both ways, 150–200mm spacing"],
                ["Raft Foundation", "16mm – 25mm", "—", "Heavy reinforcement, closer spacing"],
                ["Retaining Wall", "12mm – 20mm", "8mm", "Vertical + horizontal reinforcement"],
                ["Staircase", "10mm – 12mm", "—", "Distribution bars 8mm @ 200mm"],
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-bold">{row[0]}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{row[1]}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{row[2]}</td>
                  <td className="px-3 py-2 text-slate-400">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-slate-400 text-[12px]">
          These are general guidelines for typical Indian residential and commercial construction. Actual bar sizes, spacing, and quantities must be determined by a structural engineer based on design loads, soil conditions, and applicable building codes (IS 456 for RCC design).
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 4: How to Calculate Steel for a Slab ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">How to Calculate TMT Steel Quantity for a Slab</h2>
        <p className="mb-3">
          Estimating TMT bar quantity for a concrete slab is one of the most common calculations in Indian construction. Here is a step-by-step method:
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Step 1 — Count the bars:</strong> Determine the number of bars in each direction. For a 4m × 5m slab with 10mm bars at 150mm spacing: Along 4m side = (5000/150) + 1 = 34 bars of 4m length. Along 5m side = (4000/150) + 1 = 28 bars of 5m length.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Step 2 — Calculate total length:</strong> Total bar length = (34 × 4m) + (28 × 5m) = 136m + 140m = 276 meters of 10mm bar.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Step 3 — Calculate weight:</strong> Using D²/162 for 10mm: 10²/162 = 0.617 kg/m. Total weight = 276 × 0.617 = 170.3 kg. Add 5–8% for lapping and wastage: approximately 180–184 kg.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Quick thumb rule:</strong> For residential slabs in India, steel consumption typically ranges from 3.5 to 5 kg per square foot of built-up area (including all structural elements — slabs, beams, columns, footings). This gives a rough budget estimate before detailed design is done.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 5: Bars per Ton Quick Reference ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">How Many TMT Bars in 1 Ton? — Quick Reference</h2>
        <p className="mb-3">
          When ordering TMT bars from a steel dealer, you typically order by weight (in tons). Knowing how many pieces you get per ton helps you plan quantities accurately and avoid over-ordering or under-ordering.
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Diameter", "Wt per 12m bar", "Bars in 1 Ton", "Total Length (m)"].map(h =>
                  <th key={h} className="px-3 py-2 text-left text-slate-400 border-b border-slate-800">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {Object.entries(TMT_SIZES).map(([k, v]) => {
                const per12m = v.kgPerM * 12;
                const barsPerTon = Math.floor(1000 / per12m);
                const totalLength = barsPerTon * 12;
                return (
                  <tr key={k} className="border-b border-slate-800">
                    <td className="px-3 py-2 text-orange-500 font-mono font-bold">{k}mm</td>
                    <td className="px-3 py-2 text-slate-300 font-mono">{per12m.toFixed(2)} kg</td>
                    <td className="px-3 py-2 text-green-400 font-mono font-bold">{barsPerTon} pcs</td>
                    <td className="px-3 py-2 text-slate-300 font-mono">{totalLength} m</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-slate-400 text-[12px]">
          These numbers assume standard 12-meter bar length. If your supplier provides cut lengths (6m, 9m), divide accordingly. Always add extra for lapping (overlap at joints) and cutting wastage — typically 5–8% on site.
        </p>
      </SEOBlock>

      {/* <AD position="Below TMT Content" size="incontent" /> */}

      {/* ── FAQ (expanded from 5 to 12) ── */}
      <FAQ
        items={[
          {
            q: "How many 12mm TMT bars are in 1 ton?",
            a: "One 12mm TMT bar of 12m length weighs approximately 10.67 kg. So 1 metric ton (1000 kg) contains approximately 93 bars of 12m length. For 6m cut lengths (5.33 kg each), 1 ton contains about 187 pieces.",
          },
          {
            q: "How many 8mm TMT bars are in 1 ton?",
            a: "One 8mm TMT bar of 12m length weighs approximately 4.74 kg. So 1 ton (1000 kg) contains about 210 bars of 12m length. 8mm bars are primarily used for stirrups and rings in beams and columns.",
          },
          {
            q: "What is the D²/162 formula?",
            a: "D²/162 is a quick shortcut to calculate the weight per meter of any mild steel round bar (including TMT). Square the diameter in mm and divide by 162. For example, 16mm TMT: 16² / 162 = 256 / 162 = 1.58 kg per meter. The constant 162 comes from the full formula π/4 × D² × ρ rearranged for mm input.",
          },
          {
            q: "Is Fe 500D heavier than Fe 415?",
            a: "No. All TMT grades have the same density (7850 kg/m³) and therefore the same weight for the same diameter. A 12mm Fe 500D bar has the same nominal mass as a 12mm Fe 415 bar — 0.888 kg/m. The grade only indicates strength and ductility, not weight.",
          },
          {
            q: "What is the standard length of TMT bars in India?",
            a: "TMT rebars are supplied in standard lengths of 12 meters in India. Some suppliers also offer 6m cut lengths for smaller construction sites. Custom cut lengths can be ordered on bulk quantities from mills.",
          },
          {
            q: "Which TMT bar size is used for slab reinforcement?",
            a: "For residential slabs, 8mm to 12mm TMT bars are typically used as main reinforcement, spaced at 150–200mm center-to-center in both directions. 10mm is the most common choice for normal residential slabs. The exact size depends on the span, load, and structural design.",
          },
          {
            q: "Which TMT bar size is used for columns?",
            a: "Residential columns typically use 12mm to 16mm main bars (minimum 4 bars) with 8mm stirrups at 150–200mm spacing. For commercial and multi-story buildings, 16mm to 25mm bars are common with 8mm or 10mm rings. Always follow the structural engineer's design.",
          },
          {
            q: "How to calculate TMT bar weight for a slab or footing?",
            a: "Count the total number of bars needed in both directions, select the diameter, enter 12000mm (or your cut length) as length, and enter the total number of pieces. The calculator gives total weight in kg. Add 5–8% for lapping and wastage.",
          },
          {
            q: "What is the lapping length for TMT bars?",
            a: "Lap length depends on concrete grade, steel grade and whether the bar is in tension or compression (IS 456 cl. 26.2.5) — for common Fe 500 / M20–M25 work it usually works out to around 40–50 times the bar diameter, and many drawings simply specify 50d. For 12mm bars at 50d: 600mm lap; for 16mm: 800mm. Always follow the structural drawing, and add the laps when calculating steel quantity.",
          },
          {
            q: "How much steel is needed per square foot of construction?",
            a: "A common thumb rule in India is 3.5 to 5 kg of steel per square foot of built-up area for residential construction (including all elements — slab, beam, column, footing). For commercial buildings, it can go up to 5–7 kg/sq.ft. This is a rough estimate — always get a detailed structural design.",
          },
          {
            q: "What is the difference between TMT bar and plain round bar?",
            a: "TMT bars have ribs on the surface for better concrete bonding and are heat-treated for higher strength. Plain round bars are smooth and used for machining, fabrication, and non-concrete applications. Both weigh the same per meter for the same diameter. TMT bars are not meant for machining; welding should only be done where the designer allows it, using a suitable procedure, because heat can affect the bar's treated outer layer.",
          },
          {
            q: "Can I use this calculator for stainless steel rebar?",
            a: "This calculator is calibrated for mild steel TMT bars (density 7850 kg/m³). SS rebar has a slightly different density (7930–8000 kg/m³), so the weight would be about 1–2% higher. For SS rebar, use the Round Bar calculator and select the appropriate stainless steel grade.",
          },
        ]}
      />

      <RelatedCalcs currentId="tmt" />
    </div>
  );
}