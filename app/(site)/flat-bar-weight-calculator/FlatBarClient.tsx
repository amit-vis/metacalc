"use client";
import React, { useState, useMemo } from "react";
import { MATERIALS, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, RelatedCalcs, FAQ, SEOBlock } from "@/components/ui";
import { BuyCta } from "@/components/buyctx";

export default function FlatBarClient({ route }: { route: RouteData }) {
  const [w, setW] = useState("50"); 
  const [t, setT] = useState("6"); 
  const [len, setLen] = useState("6000");
  const [mat, setMat] = useState("Mild Steel (IS 2062)"); 
  const [pcs, setPcs] = useState("1");
  
  const wNum = parseFloat(w);
  const isWError = w !== "" && (isNaN(wNum) || wNum <= 0);

  const tNum = parseFloat(t);
  const isTError = t !== "" && (isNaN(tNum) || tNum <= 0);

  const lenNum = parseFloat(len);
  const isLenError = len !== "" && (isNaN(lenNum) || lenNum <= 0);

  const pcsNum = parseInt(pcs);
  const isPcsError = pcs !== "" && (isNaN(pcsNum) || pcsNum <= 0);

  const weight = useMemo(() => { 
    if (isWError || isTError || isLenError || isPcsError) return 0;
    const d = MATERIALS[mat]?.density || 7850; 
    return (wNum / 1000) * (tNum / 1000) * (lenNum / 1000) * d; 
  }, [wNum, tNum, lenNum, mat, isWError, isTError, isLenError, isPcsError]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-400 text-[13px] mb-4">{route.subtitle}</p>
      
      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <Select label="Material" value={mat} onChange={setMat} options={Object.keys(MATERIALS)} />
        
        <div className="grid grid-cols-2 gap-3 mt-3">
          <Input label="Width" unit="mm" value={w} onChange={setW} error={isWError} errorMessage="Must be > 0" />
          <Input label="Thickness" unit="mm" value={t} onChange={setT} error={isTError} errorMessage="Must be > 0" />
          <Input label="Length" unit="mm" value={len} onChange={setLen} error={isLenError} errorMessage="Must be > 0" />
          <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Must be > 0" />
        </div>

        <Result weight={weight} pieces={pcsNum || 1} material={mat}
          calcType="Flat Bar"
          category="Flat Products"
          inputs={[{ label: "Width", value: w, unit: "mm" }, { label: "Thickness", value: t, unit: "mm" }, { label: "Length", value: len, unit: "mm" }]}
        />
        <Formula title="Flat Bar Formula" formula="W = Width × Thickness × Length × ρ" vars={[{s:"W",d:"Width"},{s:"T",d:"Thickness"},{s:"L",d:"Length"},{s:"ρ",d:"Density"}]} />
        <BuyCta requirement="SS Flat Bar"/>
      
      </div>

      {/* <AD position="Below FlatBar Calculator" size="incontent" /> */}
      
      {/* ── SEO BLOCK 1: Formula explanation ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">How Flat Bar Weight Is Calculated</h2>
        <p className="mb-3">
          A flat bar (also called MS patti) has a simple rectangular cross-section, making it one of the easiest 
          metal products to calculate by formula. The weight formula is: <span className="text-sky-400 font-mono">Weight = Width × Thickness × Length × Density</span>, 
          where all dimensions are in metres and density is in kg/m³.
        </p>
        <p className="mb-3">
          For Mild Steel (density 7,850 kg/m³), a quick shortcut formula is: 
          <span className="text-sky-400 font-mono"> Weight (kg) = Width (mm) × Thickness (mm) × Length (m) × 0.00785</span>. 
          This avoids the need to convert every dimension to metres individually. The constant 0.00785 comes from 
          7850 / 1,000,000.
        </p>

        <h3 className="text-slate-300 text-[14px] font-bold mb-2">Worked Example — 50 × 6mm MS Flat Bar, 6m Length</h3>
        <p className="mb-2">Using the shortcut formula:</p>
        <ul className="list-disc list-inside text-slate-400 text-[13px] mb-4 space-y-1">
          <li>Weight = 50 × 6 × 6 × 0.00785</li>
          <li>Weight = 1800 × 0.00785 = <span className="text-green-400 font-bold">14.13 kg per piece</span></li>
          <li>Weight per metre = 50 × 6 × 0.00785 = <span className="text-green-400 font-bold">2.355 kg/m</span></li>
        </ul>
        <p className="text-slate-400 text-[13px]">
          This calculator automatically converts all millimetre inputs into SI units and supports 14 materials — 
          select the material from the dropdown to use the correct density value.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 2: Common sizes weight chart ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">MS Flat Bar Weight Chart — Common Sizes</h2>
        <p className="mb-3">
          Pre-calculated weight per metre for commonly used MS flat bar sizes. All values use Mild Steel density 
          of 7,850 kg/m³. For other materials, multiply the MS weight by the density ratio (e.g. × 1.0102 for SS 304).
        </p>
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="bg-slate-900">
              {["Size (W × T)", "kg/m", "6m Piece (kg)", "12m Piece (kg)"].map(h => (
                <th key={h} className="px-3 py-2 text-left text-slate-400 border-b border-slate-800">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { w: 20, t: 3 }, { w: 25, t: 3 }, { w: 25, t: 5 }, { w: 32, t: 5 },
              { w: 40, t: 5 }, { w: 40, t: 6 }, { w: 50, t: 5 }, { w: 50, t: 6 },
              { w: 50, t: 8 }, { w: 65, t: 6 }, { w: 75, t: 6 }, { w: 75, t: 8 },
              { w: 75, t: 10 }, { w: 100, t: 6 }, { w: 100, t: 8 }, { w: 100, t: 10 },
              { w: 100, t: 12 }, { w: 150, t: 10 }, { w: 150, t: 12 },
            ].map(({ w: width, t: thick }) => {
              const kgm = width * thick * 0.00785;
              return (
                <tr key={`${width}x${thick}`} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-mono font-bold">{width} × {thick} mm</td>
                  <td className="px-3 py-2 text-green-400 font-mono font-bold">{kgm.toFixed(3)}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{(kgm * 6).toFixed(2)}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{(kgm * 12).toFixed(2)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-3 text-slate-400 text-[12px]">
          Common supply lengths are around 5.5–6m (longer on order). Flat sizes are listed in IS 1731; actual weight 
          varies within the rolling tolerances of IS 1852.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 3: Applications ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Common Applications of MS Flat Bars</h2>
        <p className="mb-3">
          Flat bars are one of the most versatile steel products in fabrication and construction. In structural 
          steelwork, they serve as gusset plates, stiffener plates, base plate shims, and connection cleats. 
          Flat bars welded to the flanges of beams act as cover plates to increase the bending capacity of 
          under-strength sections without replacing the entire beam.
        </p>
        <p className="mb-3">
          In general fabrication, flat bars are used for gate frames, window grills, shelving brackets, machinery 
          guards, and conveyor guides. Thinner flat bars (3–5mm) are commonly used for decorative ironwork, 
          while thicker sections (10–25mm) serve as machine base components and wear strips.
        </p>
        <p className="mb-3">
          In the electrical industry, copper and aluminium flat bars (bus bars) carry high-current electrical 
          connections in switchgear panels, transformers, and power distribution boards. The weight calculation 
          formula is identical — only the material density changes. Select Copper (8,940 kg/m³) or Aluminium 
          (2,700 kg/m³) from the material dropdown.
        </p>
      </SEOBlock>

      {/* ── FAQ ── */}
      <FAQ
        items={[
          { 
            q: "What is the difference between a flat bar and a plate?", 
            a: "The weight formula is identical — Width × Thickness × Length × Density. The difference is in the product form: flat bars are narrow (typically 20mm to 150mm wide) and supplied in long lengths (6m or 12m), while plates are wide sheets (1250mm, 1500mm, or 2000mm wide) supplied in standard sheet sizes or cut-to-size." 
          },
          { 
            q: "What is the weight of a 50×6 MS flat bar per metre?", 
            a: "A 50mm × 6mm MS flat bar weighs 2.355 kg/m. For a standard 6m piece, the weight is 14.13 kg. Calculated using: 50 × 6 × 0.00785 = 2.355 kg/m." 
          },
          { 
            q: "What does the 0.00785 constant mean in the MS flat bar formula?", 
            a: "The constant 0.00785 is the density of Mild Steel (7,850 kg/m³) divided by 1,000,000. It allows you to enter width and thickness in mm and length in metres directly: Weight (kg) = W (mm) × T (mm) × L (m) × 0.00785. This shortcut only works for MS — for other materials, use the respective density value." 
          },
          { 
            q: "Is there a rolling tolerance for MS flat bars?", 
            a: "Yes. Hot-rolled flats are made within the dimensional tolerances of IS 1852 (sizes per IS 1731), so the actual weight can be a few percent above or below the theoretical value. The calculator gives the theoretical weight — billing is usually on weighbridge weight." 
          },
          { 
            q: "How do I calculate the weight of a stainless steel flat bar?", 
            a: "Select 'Stainless Steel 304' or 'Stainless Steel 316' from the material dropdown. SS 304 has a density of 7,930 kg/m³ (about 1% heavier than MS), and SS 316 has a density of 8,000 kg/m³ (about 1.9% heavier). The calculator applies the correct density automatically." 
          },
          { 
            q: "What is the weight of a 100×10 MS flat bar per metre?", 
            a: "A 100mm × 10mm MS flat bar weighs 7.85 kg/m. A 6m piece weighs 47.1 kg and a 12m piece weighs 94.2 kg. This is one of the most commonly used sizes for structural gusset plates and stiffeners." 
          },
          { 
            q: "Can I use this calculator for copper or aluminium bus bars?", 
            a: "Yes. Select Copper (8,940 kg/m³) or Aluminium 6061 (2,700 kg/m³) from the material dropdown. The formula is the same — only the density changes. A 50×6 aluminium flat weighs about 0.81 kg/m compared to 2.355 kg/m for MS — about 65% lighter. (Busbars are usually EC-grade aluminium such as 6101/1350, with practically the same density.)" 
          },
          { 
            q: "How do I calculate the weight of a tapered flat bar?", 
            a: "For a flat bar that tapers from one width to another, use the average width: Average Width = (W1 + W2) / 2. Enter this average width and the constant thickness into the calculator. This gives a close approximation — exact weight requires integration along the length." 
          },
        ]}
      />
      
      <RelatedCalcs currentId="flatbar" />
    </div>
  );
}