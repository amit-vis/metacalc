"use client";
import React, { useState, useMemo } from "react";
import { TMT_SIZES, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, AD, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";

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
    // Fallback: D²/162 formula for custom diameter
    const D = diaNum;
    const L = lenNum / 1000;
    return (D * D / 162) * L;
  }, [diaNum, lenNum, isDiaError, isLenError, isPcsError, selectedSize]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>

      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <Select
          label="TMT Bar Diameter"
          value={dia}
          onChange={setDia}
          options={Object.keys(TMT_SIZES).map(k => ({
            value: k,
            label: `${k} mm — ${TMT_SIZES[k].kgPerM} kg/m (${TMT_SIZES[k].grade})`
          }))}
        />

        <div className="grid grid-cols-2 gap-3 mt-3">
          <Input
            label="Length"
            unit="mm"
            value={len}
            onChange={setLen}
            error={isLenError}
            errorMessage="Length must be greater than 0"
          />
          <Input
            label="Quantity"
            unit="pcs"
            value={pcs}
            onChange={setPcs}
            error={isPcsError}
            errorMessage="Qty must be > 0"
          />
        </div>

        <Result
          weight={weight}
          pieces={pcsNum || 1}
          material="Mild Steel (IS 2062)"
          calcType="TMT Bar"
          category="Bar / Rod"
          inputs={[
            { label: "Diameter", value: dia, unit: "mm" },
            { label: "Length", value: len, unit: "mm" },
          ]}
        />
        <Formula
          title="TMT Bar Formula (D²/162)"
          formula="W = (D² / 162) × Length (m)"
          vars={[
            { s: "D", d: "Diameter in mm" },
            { s: "162", d: "Constant for MS (density ÷ π/4)" },
            { s: "W", d: "Weight in kg" },
          ]}
        />
      </div>

      <AD position="Below TMT Calculator" size="incontent" />

      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">TMT Bar Weight Chart — IS 1786</h2>
        <p className="mb-3">
          TMT (Thermo Mechanically Treated) bars are the standard reinforcement steel used in all RCC construction in India.
          This calculator uses the exact IS 1786 standard weight per meter values. The D²/162 shortcut formula gives the same result for mild steel density (7850 kg/m³).
        </p>
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="bg-slate-900">
              {["Dia (mm)", "kg/m", "Per 12m Bar (kg)", "Bars per Ton"].map(h => (
                <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>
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
          TMT bars come in grades Fe 415, Fe 500, Fe 500D, and Fe 550D as per IS 1786. The grade number indicates the minimum yield
          strength in MPa. Fe 500D is the most commonly used grade in India for residential and commercial construction.
          All grades have the same density and therefore the same weight — the grade only affects strength, not mass.
        </p>
      </SEOBlock>

      <FAQ
        items={[
          {
            q: "How many 12mm TMT bars are in 1 ton?",
            a: "One 12mm TMT bar of 12m length weighs approximately 10.67 kg. So 1 metric ton (1000 kg) contains approximately 93 bars of 12m length.",
          },
          {
            q: "What is the D²/162 formula?",
            a: "D²/162 is a quick shortcut to calculate the weight per meter of any mild steel round bar (including TMT). Square the diameter in mm and divide by 162. For example, 16mm TMT: 16² / 162 = 1.58 kg per meter.",
          },
          {
            q: "Is Fe 500D heavier than Fe 415?",
            a: "No. All TMT grades have the same density (7850 kg/m³) and therefore the same weight for the same diameter. The grade only indicates tensile strength, not weight.",
          },
          {
            q: "What is the standard length of TMT bars in India?",
            a: "TMT rebars are supplied in standard lengths of 12 meters in India. Some suppliers also offer 6m cut lengths for smaller construction sites.",
          },
          {
            q: "How to calculate TMT bar weight for a slab or footing?",
            a: "Count the total number of bars needed, select the diameter, enter 12000mm as length (or your cut length), and enter the total number of pieces. The calculator will give you the total weight in kg.",
          },
        ]}
      />

      <RelatedCalcs currentId="tmt" />
    </div>
  );
}