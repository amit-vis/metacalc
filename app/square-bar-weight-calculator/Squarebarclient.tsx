"use client";
import React, { useState, useMemo } from "react";
import { MATERIALS, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, AD, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";

export default function SquareBarClient({ route }: { route: RouteData }) {
  const [side, setSide] = useState("25");
  const [len, setLen] = useState("6000");
  const [mat, setMat] = useState("Mild Steel (IS 2062)");
  const [pcs, setPcs] = useState("1");

  const sideNum = parseFloat(side);
  const isSideError = side !== "" && (isNaN(sideNum) || sideNum <= 0);

  const lenNum = parseFloat(len);
  const isLenError = len !== "" && (isNaN(lenNum) || lenNum <= 0);

  const pcsNum = parseInt(pcs);
  const isPcsError = pcs !== "" && (isNaN(pcsNum) || pcsNum <= 0);

  const weight = useMemo(() => {
    if (isSideError || isLenError || isPcsError) return 0;
    const d = MATERIALS[mat]?.density || 7850;
    const S = sideNum / 1000;
    const L = lenNum / 1000;
    return S * S * L * d;
  }, [sideNum, lenNum, mat, isSideError, isLenError, isPcsError]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>

      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <Select label="Material" value={mat} onChange={setMat} options={Object.keys(MATERIALS)} />

        <div className="grid grid-cols-2 gap-3 mt-3">
          <Input
            label="Side"
            unit="mm"
            value={side}
            onChange={setSide}
            error={isSideError}
            errorMessage="Must be > 0"
          />
          <Input
            label="Length"
            unit="mm"
            value={len}
            onChange={setLen}
            error={isLenError}
            errorMessage="Must be > 0"
          />
          <Input
            label="Quantity"
            unit="pcs"
            value={pcs}
            onChange={setPcs}
            error={isPcsError}
            errorMessage="Must be > 0"
          />
        </div>

        <Result
          weight={weight}
          pieces={pcsNum || 1}
          material={mat}
          calcType="Square Bar"
          category="Bar / Rod"
          inputs={[
            { label: "Side", value: side, unit: "mm" },
            { label: "Length", value: len, unit: "mm" },
          ]}
        />
        <Formula
          title="Square Bar Formula"
          formula="W = Side² × Length × ρ"
          vars={[
            { s: "Side", d: "Side dimension in meters" },
            { s: "L", d: "Length in meters" },
            { s: "ρ", d: "Material Density in kg/m³" },
          ]}
        />
      </div>

      <AD position="Below SquareBar Calculator" size="incontent" />

      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Square Bar Weight per Meter Chart (Mild Steel)</h2>
        <p className="mb-3">
          A square bar (also called MS square or chowkor sariya) has a simple square cross-section.
          The weight formula is straightforward: Side × Side × Length × Density. For mild steel,
          a quick shortcut is <span className="text-sky-400 font-mono">Side² × 0.00785 = kg/m</span> (where side is in mm).
        </p>
        <div className="grid grid-cols-3 gap-2">
          {[
            ["8mm", "0.502 kg"],
            ["10mm", "0.785 kg"],
            ["12mm", "1.130 kg"],
            ["16mm", "2.010 kg"],
            ["20mm", "3.140 kg"],
            ["25mm", "4.906 kg"],
            ["32mm", "8.038 kg"],
            ["40mm", "12.560 kg"],
            ["50mm", "19.625 kg"],
          ].map(([d, w]) => (
            <div key={d} className="p-2 rounded bg-gray-900 border border-slate-800">
              <span className="text-orange-500 font-mono text-[13px] font-bold">{d}</span>
              <span className="text-slate-400 text-[11px] ml-2">{w}</span>
            </div>
          ))}
        </div>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">Square Bar vs Round Bar Weight</h3>
        <p className="mt-3">
          A square bar is always heavier than a round bar of the same nominal dimension.
          Specifically, a square bar weighs approximately <strong className="text-orange-500">27.3% more</strong> than
          a round bar of the same dimension, because a circle inscribed inside a square covers only π/4 ≈ 78.5% of the area.
          For example, a 25mm square bar weighs 4.91 kg/m while a 25mm round bar weighs 3.85 kg/m.
        </p>
      </SEOBlock>

      <FAQ
        items={[
          {
            q: "How to calculate square bar weight per meter?",
            a: "Multiply side × side × 0.00785 (for mild steel). For example, a 25mm square bar: 25 × 25 × 0.00785 = 4.906 kg per meter.",
          },
          {
            q: "What is the difference between a square bar and a square tube?",
            a: "A square bar is a solid cross-section, while a square tube (SHS — Square Hollow Section) is hollow with a wall thickness. Use the Pipe/Tube calculator for hollow sections.",
          },
          {
            q: "Is a square bar heavier than a round bar of the same size?",
            a: "Yes. A square bar with side 'S' is 27.3% heavier than a round bar with diameter 'S', because the square has more cross-sectional area than the inscribed circle.",
          },
          {
            q: "What are common square bar sizes available in India?",
            a: "Standard MS square bars in India are available in sizes from 8mm to 100mm side, in commercial lengths of 5.5m to 6m. Common sizes include 10mm, 12mm, 16mm, 20mm, 25mm, and 32mm.",
          },
        ]}
      />

      <RelatedCalcs currentId="squarebar" />
    </div>
  );
}