"use client";
import React, { useState, useMemo } from "react";
import { MATERIALS, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";
import { BuyCta } from "@/components/buyctx";

export default function CirclePlateClient({ route }: { route: RouteData }) {
  const [dia, setDia] = useState("300");
  const [t, setT] = useState("10");
  const [mat, setMat] = useState("Mild Steel (IS 2062)");
  const [pcs, setPcs] = useState("1");

  const diaNum = parseFloat(dia);
  const isDiaError = dia !== "" && (isNaN(diaNum) || diaNum <= 0);
  const tNum = parseFloat(t);
  const isTError = t !== "" && (isNaN(tNum) || tNum <= 0);
  const pcsNum = parseInt(pcs);
  const isPcsError = pcs !== "" && (isNaN(pcsNum) || pcsNum <= 0);

  const weight = useMemo(() => {
    if (isDiaError || isTError || isPcsError) return 0;
    const d = MATERIALS[mat]?.density || 7850;
    const D = diaNum / 1000;
    const T = tNum / 1000;
    return (Math.PI / 4) * D * D * T * d;
  }, [diaNum, tNum, mat, isDiaError, isTError, isPcsError]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>

      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <Select label="Material" value={mat} onChange={setMat} options={Object.keys(MATERIALS)} />
        <div className="grid grid-cols-2 gap-3 mt-3">
          <Input label="Diameter" unit="mm" value={dia} onChange={setDia} error={isDiaError} errorMessage="Must be > 0" />
          <Input label="Thickness" unit="mm" value={t} onChange={setT} error={isTError} errorMessage="Must be > 0" />
          <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Must be > 0" />
        </div>

        <Result weight={weight} pieces={pcsNum || 1} material={mat}
          calcType="Circle Plate" category="Flat Products"
          inputs={[
            { label: "Diameter", value: dia, unit: "mm" },
            { label: "Thickness", value: t, unit: "mm" },
          ]}
        />
        <Formula title="Circle Plate Formula" formula="W = π/4 × D² × T × ρ"
          vars={[
            { s: "D", d: "Diameter in meters" },
            { s: "T", d: "Thickness in meters" },
            { s: "ρ", d: "Material Density in kg/m³" },
          ]}
        />
         <BuyCta requirement="Circle / Round Plate / Disc"/>
      </div>

      {/* <AD position="Below Circle Plate Calculator" size="incontent" /> */}

      {/* ── SEO BLOCK 1: Formula + Weight Chart (improved) ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">How to Calculate Circle Plate Weight</h2>
        <p>A circular plate (round disc) uses the formula <span className="text-sky-400 font-mono">Weight = π/4 × D² × Thickness × Density</span>. This is the same as calculating the volume of a cylinder and multiplying by density. The π/4 factor (≈ 0.7854) converts the square of the diameter into the area of the circle.</p>
        <p className="mt-3">For example, a <strong>300mm diameter × 10mm thick MS circle plate</strong> weighs: π/4 × 0.3² × 0.01 × 7850 = <strong className="text-orange-500">5.55 kg</strong>.</p>
        <p className="mt-3">A quick mental shortcut: a circular plate weighs approximately <strong className="text-orange-500">78.54%</strong> of a square plate with the same side length as the circle's diameter. So if you know the weight of a square plate, multiply by 0.785 to get the circle plate weight.</p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">Circle Plate Weight Chart (MS, 10mm Thick)</h3>
        <div className="grid grid-cols-3 gap-2">
          {[
            ["100mm", "0.62 kg"],
            ["150mm", "1.39 kg"],
            ["200mm", "2.47 kg"],
            ["250mm", "3.85 kg"],
            ["300mm", "5.55 kg"],
            ["400mm", "9.86 kg"],
            ["500mm", "15.41 kg"],
            ["600mm", "22.19 kg"],
            ["800mm", "39.46 kg"],
          ].map(([d, w]) => (
            <div key={d} className="p-2 rounded bg-gray-900 border border-slate-800">
              <span className="text-orange-500 font-mono text-[13px] font-bold">{d}</span>
              <span className="text-slate-400 text-[11px] ml-2">{w}</span>
            </div>
          ))}
        </div>
      </SEOBlock>

      {/* ── SEO BLOCK 2: Ring / Flange Weight ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Ring & Flange Blank Weight Calculation</h2>
        <p className="mb-3">
          Flanges, ring plates, and washers are essentially circular plates with a center hole. To calculate their weight, you need to find the weight of the outer disc and subtract the weight of the inner hole disc.
        </p>
        <p className="mb-3 text-sky-400 font-mono text-[13px]">
          Ring Weight = π/4 × (OD² − ID²) × Thickness × Density
        </p>
        <p className="mb-3">
          For example, a flange blank with <strong className="text-slate-200">400mm OD × 200mm ID × 20mm thick</strong> in Mild Steel:
        </p>
        <p className="mb-3">
          Outer disc = π/4 × 0.4² × 0.02 × 7850 = <strong>19.72 kg</strong>. Inner hole = π/4 × 0.2² × 0.02 × 7850 = <strong>4.93 kg</strong>. Ring weight = 19.72 − 4.93 = <strong className="text-orange-500">14.79 kg</strong>.
        </p>
        <p className="mb-3">
          This calculator gives you the solid disc weight. For ring flanges, calculate twice (once for OD, once for ID) and subtract manually. Common flange sizes in India follow IS 6392 (steel pipe flanges, PN ratings) and ASME B16.5 (Class 150/300… for process and export projects). The table below shows ASME B16.5 Class 150 dimensions — PN-rated flanges have different ODs.
        </p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">Common Flange Blank Sizes — ASME B16.5 Class 150</h3>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Pipe Size", "Flange OD (mm)", "Bolt Circle / PCD (mm)", "Typical Blank Thickness"].map(hd => (
                  <th key={hd} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{hd}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["2″ (50 NB)", "152.4", "120.7", "~20 – 25mm"],
                ["3″ (80 NB)", "190.5", "152.4", "~25 – 30mm"],
                ["4″ (100 NB)", "228.6", "190.5", "~25 – 32mm"],
                ["6″ (150 NB)", "279.4", "241.3", "~28 – 35mm"],
                ["8″ (200 NB)", "342.9", "298.5", "~30 – 38mm"],
                ["10″ (250 NB)", "406.4", "362.0", "~32 – 40mm"],
                ["12″ (300 NB)", "482.6", "431.8", "~35 – 45mm"],
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-mono font-bold">{row[0]}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{row[1]}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{row[2]}</td>
                  <td className="px-3 py-2 text-slate-400 font-mono">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-slate-500 text-[12px]">
          Blank thickness is indicative (finished flange thickness plus machining allowance) — check the flange type and drawing. For a PN16 flange (EN 1092-1 / IS 6392), a 50 NB flange has 165mm OD and 125mm PCD.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 3: Applications ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Where Are Circle Plates Used?</h2>
        <p className="mb-3">
          Circular plates and round discs are one of the most widely used shapes in industrial fabrication. Unlike rectangular plates which are used as-is from stock, circle plates are always cut-to-order from standard rectangular sheets using flame cutting, plasma cutting, laser cutting, or waterjet cutting.
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Application", "Typical Material", "Typical Size Range", "Thickness"].map(hd => (
                  <th key={hd} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{hd}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Pipe end caps", "MS / SS", "50 – 600mm dia", "3 – 12mm"],
                ["Flange blanks", "MS / CS / SS", "100 – 800mm dia", "12 – 40mm"],
                ["Pressure vessel heads", "SA 516 Gr 70", "500 – 3000mm dia", "10 – 50mm"],
                ["Column base plates", "MS (IS 2062)", "200 – 600mm dia", "12 – 25mm"],
                ["Manhole covers", "Cast Iron / MS", "450 – 600mm dia", "12 – 20mm"],
                ["Machine mounting plates", "EN8 / EN24", "100 – 500mm dia", "10 – 30mm"],
                ["Decorative discs", "SS 304 / Brass", "50 – 300mm dia", "1 – 6mm"],
                ["Gasket blanks", "SS / Copper", "50 – 400mm dia", "1 – 3mm"],
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-bold">{row[0]}</td>
                  <td className="px-3 py-2 text-slate-300">{row[1]}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{row[2]}</td>
                  <td className="px-3 py-2 text-slate-400 font-mono">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SEOBlock>

      {/* ── SEO BLOCK 4: Multi-thickness Chart ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Circle Plate Weight Chart — Multiple Thicknesses (MS)</h2>
        <p className="mb-3">
          Below is a comprehensive weight chart for MS circle plates across commonly used diameters and thicknesses. All weights are in kg and calculated using density 7850 kg/m³.
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Diameter", "6mm", "10mm", "12mm", "16mm", "20mm", "25mm"].map(hd => (
                  <th key={hd} className="px-2 py-2 text-left text-slate-500 border-b border-slate-800">{hd}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["100mm", "0.37", "0.62", "0.74", "0.99", "1.23", "1.54"],
                ["150mm", "0.83", "1.39", "1.66", "2.22", "2.77", "3.46"],
                ["200mm", "1.48", "2.47", "2.96", "3.95", "4.93", "6.16"],
                ["250mm", "2.31", "3.85", "4.63", "6.17", "7.71", "9.63"],
                ["300mm", "3.33", "5.55", "6.66", "8.88", "11.10", "13.88"],
                ["400mm", "5.92", "9.86", "11.84", "15.78", "19.73", "24.66"],
                ["500mm", "9.25", "15.41", "18.50", "24.66", "30.83", "38.54"],
                ["600mm", "13.32", "22.19", "26.63", "35.51", "44.39", "55.49"],
                ["800mm", "23.68", "39.46", "47.35", "63.13", "78.91", "98.64"],
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800">
                  <td className="px-2 py-2 text-orange-500 font-mono font-bold">{row[0]}</td>
                  {row.slice(1).map((cell, j) => (
                    <td key={j} className="px-2 py-2 text-slate-300 font-mono">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-slate-500 text-[12px]">
          For SS 304, add approximately 1% to these values. For Aluminium, multiply by 0.344 (density ratio 2700/7850). For Copper, multiply by 1.139 (density ratio 8940/7850).
        </p>
      </SEOBlock>

      {/* <AD position="Below Circle Plate Content" size="incontent" /> */}

      {/* ── FAQ (expanded from 5 to 10) ── */}
      <FAQ
        items={[
          { q: "How to calculate circle plate weight?", a: "Use the formula π/4 × D² × T × ρ. Enter the diameter and thickness in mm above, and select your material. The calculator does all the unit conversion automatically. For MS, a shortcut is: (D in mm)² × Thickness (mm) × 0.00000617 = weight in kg." },
          { q: "What is the weight of a 300mm circle plate in 10mm MS?", a: "A 300mm diameter, 10mm thick Mild Steel circle plate weighs approximately 5.55 kg. In 12mm thickness, the same diameter plate weighs 6.66 kg, and in 20mm it weighs 11.10 kg." },
          { q: "How to calculate flange blank weight with a center hole?", a: "Calculate the outer disc weight and subtract the inner disc weight. The formula is: π/4 × (OD² − ID²) × Thickness × Density. Use this calculator twice — once for the outer diameter and once for the inner hole diameter — then subtract." },
          { q: "What is the weight of a 500mm circle plate in 20mm MS?", a: "A 500mm diameter, 20mm thick MS circle plate weighs approximately 30.83 kg. This is a common size for pressure vessel end caps and large flange blanks." },
          { q: "Is circle plate weight different for SS 304?", a: "Yes. SS 304 has a density of 7930 kg/m³ (vs 7850 for MS), so it will be about 1% heavier for the same dimensions. A 300mm × 10mm SS 304 circle plate weighs approximately 5.61 kg vs 5.55 kg for MS." },
          { q: "How is a circle plate cut from a rectangular sheet?", a: "Circle plates are cut from standard rectangular steel sheets using CNC flame cutting (for MS, 6mm+), plasma cutting (for thinner plates and SS), laser cutting (for precision work), or waterjet cutting (for heat-sensitive materials). The scrap percentage is approximately 21.5% (the corners cut away from a circle inscribed in a square)." },
          { q: "Can I use this for round bar end faces?", a: "Yes. The formula is mathematically identical. A circle plate of diameter D and thickness T is the same as a very short round bar of the same diameter. For thin discs (under 5mm), this calculator is more practical than the round bar calculator." },
          { q: "What is the material wastage when cutting circles from a sheet?", a: "When cutting a single circle from a square piece of equal side, the material wastage is approximately 21.5% (1 − π/4 = 0.2146). By nesting multiple circles on a larger sheet using optimized cutting patterns, wastage can be reduced to 10–15% depending on the arrangement." },
          { q: "How to calculate the weight of a dished end / pressure vessel head?", a: "A dished end (torispherical or ellipsoidal head) is pressed from a flat circular blank that is larger than the finished head OD — roughly 1.1 to 1.3 × OD depending on head type and straight face. For a quick estimate, enter that blank diameter and the plate thickness here (the forming process thins the knuckle slightly, but the mass of the blank is what you buy). For accurate figures, use the dished-end manufacturer's blank-size chart. Head shapes and thickness design follow ASME Section VIII / IS 2825." },
          { q: "What thickness of circle plate is commonly used for pipe end caps?", a: "For low-pressure applications (water, air), 3–6mm thick end caps are common for pipes up to 6 inches. For medium pressure, 8–12mm is typical. For high-pressure vessels and boiler applications, 16mm and above is specified. These are rough practice values — always follow the design code (IS 2825, ASME VIII) for pressure-rated applications." },
        ]}
      />

      <RelatedCalcs currentId="circleplate" />
    </div>
  );
}