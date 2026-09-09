"use client";
import React, { useState, useMemo } from "react";
import { MATERIALS, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, AD, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";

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

        <Result
          weight={weight}
          pieces={pcsNum || 1}
          material={mat}
          calcType="Circle Plate"
          category="Flat Products"
          inputs={[
            { label: "Diameter", value: dia, unit: "mm" },
            { label: "Thickness", value: t, unit: "mm" },
          ]}
        />
        <Formula
          title="Circle Plate Formula"
          formula="W = π/4 × D² × T × ρ"
          vars={[
            { s: "D", d: "Diameter in meters" },
            { s: "T", d: "Thickness in meters" },
            { s: "ρ", d: "Material Density in kg/m³" },
          ]}
        />
      </div>

      <AD position="Below Circle Plate Calculator" size="incontent" />

      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Circle Plate Weight Calculation</h2>
        <p>A circular plate (round disc) uses the formula <span className="text-sky-400 font-mono">Weight = π/4 × D² × Thickness × Density</span>. This is the same as calculating the volume of a cylinder and multiplying by density.</p>
        <p className="mt-3">For example, a <strong>300mm diameter × 10mm thick MS circle plate</strong> weighs: π/4 × 0.3² × 0.01 × 7850 = <strong className="text-orange-500">5.55 kg</strong>.</p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">Common Circle Plate Weights (MS, 10mm Thick)</h3>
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

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">Applications</h3>
        <p>Circular plates are used for pipe end caps, flange blanks, pressure vessel heads, manhole covers, base plates for round columns, and decorative disc components. They are typically laser-cut, plasma-cut, or flame-cut from standard MS or SS sheets.</p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">Ring / Flange Weight</h3>
        <p>To calculate the weight of a ring or flange (with a hole), calculate the weight of the outer disc minus the weight of the inner hole disc. For example, a 400mm OD × 200mm ID × 20mm thick MS ring = (weight of 400mm disc) − (weight of 200mm disc) = 19.72 − 4.93 = <strong className="text-orange-500">14.79 kg</strong>.</p>
      </SEOBlock>

      <FAQ
        items={[
          { q: "How to calculate circle plate weight?", a: "Use the formula π/4 × D² × T × ρ. Enter the diameter and thickness in mm above, and select your material. The calculator does all the conversion automatically." },
          { q: "What is the weight of a 300mm circle plate in 10mm MS?", a: "A 300mm diameter, 10mm thick Mild Steel circle plate weighs approximately 5.55 kg." },
          { q: "How to calculate flange blank weight with a center hole?", a: "Calculate the outer disc weight minus the inner disc weight. Use this calculator twice — once for the outer diameter and once for the inner hole diameter — then subtract." },
          { q: "Is circle plate weight different for SS 304?", a: "Yes. SS 304 has a density of 7930 kg/m³ (vs 7850 for MS), so it will be about 1% heavier for the same dimensions. Select 'Stainless Steel 304' from the material dropdown." },
          { q: "Can I use this for round bar end faces?", a: "The formula is the same. A circle plate of diameter D and thickness T is mathematically identical to a very short round bar of the same diameter." },
        ]}
      />

      <RelatedCalcs currentId="circleplate" />
    </div>
  );
}