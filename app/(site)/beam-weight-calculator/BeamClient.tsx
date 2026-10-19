"use client";
import React, { useState, useMemo } from "react";
import { BEAM_SIZES, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, RelatedCalcs, FAQ, SEOBlock } from "@/components/ui";
import { BuyCta } from "@/components/buyctx";

export default function BeamClient({ route }: { route: RouteData }) {
  const [size, setSize] = useState("ISMB 200"); 
  const [len, setLen] = useState("6000"); 
  const [pcs, setPcs] = useState("1");
  
  const lenNum = parseFloat(len);
  const isLenError = len !== "" && (isNaN(lenNum) || lenNum <= 0);
  const pcsNum = parseInt(pcs);
  const isPcsError = pcs !== "" && (isNaN(pcsNum) || pcsNum <= 0);

  const weight = useMemo(() => { 
    const wt = BEAM_SIZES[size];
    if (!wt || isLenError || isPcsError) return 0; 
    return wt * (lenNum / 1000); 
  }, [size, lenNum, isLenError, isPcsError]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>
      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <Select label="ISMB Size" value={size} onChange={setSize} options={Object.keys(BEAM_SIZES).map(k => ({value:k, label:`${k} — ${BEAM_SIZES[k]} kg/m`}))} />
        
        <div className="grid grid-cols-2 gap-3 mt-3">
          <Input 
            label="Length" 
            unit="mm" 
            value={len} 
            onChange={setLen} 
            error={isLenError}
            errorMessage="Length must be greater than 0"
          />
          <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} />
        </div>

        <Result weight={weight} pieces={parseInt(pcs)||1} material="Mild Steel (IS 2062)"
          calcType="ISMB Beam"
          category="Structural"
          inputs={[{ label: "Size", value: size, unit: "" }, { label: "Length", value: len, unit: "mm" }]}
        />
        <BuyCta requirement="ISMB — Medium Beam "/>
      </div>

      {/* <AD position="Below Beam" size="incontent" /> */}

      {/* ── SEO BLOCK 1: How beam weight works ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">How ISMB Beam Weight Is Calculated</h2>
        <p className="mb-3">
          ISMB (Indian Standard Medium Weight Beam) sections have a distinctive I-shaped cross-section — two 
          parallel flanges connected by a vertical web. The flanges resist bending forces while the web handles 
          shear. Because the flange-to-web junction has a fillet radius and older mill-rolled sections have slightly 
          tapered flange edges, calculating beam weight from simple rectangular dimensions gives inaccurate results.
        </p>
        <p className="mb-3">
          This calculator uses the exact unit weight per metre from IS 808. The formula is straightforward: 
          Total Weight (kg) = IS 808 Unit Weight (kg/m) × Length (m). For example, ISMB 250 has a unit weight 
          of 37.3 kg/m, so a 6 metre beam weighs 37.3 × 6 = 223.8 kg.
        </p>
        <p className="mb-4">
          ISMB sections are manufactured under IS 2062 material specification (E250 grade is most common) and range 
          from ISMB 100 (11.5 kg/m) to ISMB 600 (122.6 kg/m). For wider-flange beams, refer to ISWB sections, and 
          for heavy columns, refer to ISHB — both available in the IS 808 Steel Table.
        </p>

        <h3 className="text-slate-300 text-[14px] font-bold mb-2">Worked Example — ISMB 300 Floor Beams (8 Pieces × 10m)</h3>
        <p className="mb-2">
          A contractor needs 8 pieces of ISMB 300, each 10 metres long, for floor beams in a commercial building:
        </p>
        <ul className="list-disc list-inside text-slate-400 text-[13px] mb-4 space-y-1">
          <li>ISMB 300 unit weight = 44.2 kg/m (IS 808)</li>
          <li>Weight per piece = 44.2 × 10 = 442 kg</li>
          <li>Total for 8 pieces = 442 × 8 = <span className="text-green-400 font-bold">3,536 kg (3.54 tonnes)</span></li>
          <li>With 5% rolling tolerance = 3,536 × 1.05 ≈ 3,713 kg</li>
          <li>Minimum crane capacity for single lift = ~500 kg (442 kg + rigging weight)</li>
        </ul>
      </SEOBlock>

      {/* ── SEO BLOCK 2: Full weight chart ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">ISMB Beam Weight Chart — Complete IS 808 Reference</h2>
        <p className="mb-3">
          All standard ISMB beam sizes from ISMB 100 to ISMB 600 with weight per metre, weight per standard 
          length, and pieces per tonne. These values are essential for material indenting, transport planning, 
          and structural cost estimation.
        </p>
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="bg-slate-900">
              {["Size", "Depth (mm)", "kg/m", "6m Piece (kg)", "12m Piece (kg)", "Pcs/Tonne (12m)"].map(h => (
                <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(BEAM_SIZES).map(([k, v]) => {
              const depth = k.replace("ISMB ", "");
              const per12m = v * 12;
              const pcsPerTonne = Math.floor(1000 / per12m);
              return (
                <tr key={k} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-mono font-bold">{k}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{depth}</td>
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
          Source: IS 808:1989 (Bureau of Indian Standards). Rolling tolerance per IS 1852 allows +2.5% to +5% 
          variation in actual weight.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 3: Applications ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Common Applications of ISMB Beams</h2>
        <p className="mb-3">
          ISMB beams are the primary load-carrying horizontal members in steel-framed buildings. In multi-storey 
          construction, ISMB 200 to ISMB 300 serve as floor beams supporting concrete slabs, while ISMB 400 to 
          ISMB 600 are used as main girders spanning between columns. The choice depends on span, loading, and 
          deflection limits specified in IS 800.
        </p>
        <p className="mb-3">
          In industrial construction, ISMB beams support crane rails where they must withstand dynamic wheel loads 
          and lateral surge forces. ISMB 300 to ISMB 500 are typical for EOT cranes up to 10-tonne capacity. For 
          larger cranes, built-up plate girders or ISWB wide-flange beams are preferred.
        </p>
        <p className="mb-3">
          Smaller sizes (ISMB 100–200) find use as lintels over door and window openings, basement retaining wall 
          supports, and grillage beams in machine foundations. In bridge construction, ISMB sections are used in 
          minor-span bridges, pedestrian overpasses, and as cross-bracing members in plate girder bridges.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 4: Comparison ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">ISMB vs ISLB vs ISWB vs ISHB — Which Section to Choose?</h2>
        <p className="mb-3">
          IS 808 defines four I/H-shaped beam types, each optimized for different structural requirements. ISMB 
          (Medium Beam) is the general-purpose choice with a balanced depth-to-flange ratio — suitable for most 
          building beams and the most widely stocked section across India.
        </p>
        <p className="mb-3">
          ISLB (Light Beam) has narrower flanges and weighs 15–25% less than ISMB of the same depth. Choose ISLB 
          for moderate loads where steel weight savings matter — common in residential mezzanines and light 
          platforms. However, ISLB has lower lateral stability and needs more frequent bracing.
        </p>
        <p className="mb-3">
          ISWB (Wide Flange Beam) has significantly wider flanges, providing much higher minor-axis stiffness (Iyy). 
          Specify ISWB for unbraced spans or biaxial bending conditions. ISWB 600 at 133.7 kg/m is the heaviest 
          standard rolled section in India.
        </p>
        <p className="mb-3">
          ISHB (Heavy Beam) has nearly equal depth and flange width, making it an H-column. ISHB is primarily used 
          as columns — its near-square shape gives similar radius of gyration about both axes, which is ideal for 
          compression members that can buckle in any direction.
        </p>
      </SEOBlock>

      {/* ── FAQ ── */}
      <FAQ
        items={[
          { 
            q: "What is the weight of ISMB 200 per metre?", 
            a: "ISMB 200 weighs 25.4 kg/m as per IS 808. A 6m piece weighs 152.4 kg and a 12m piece weighs 304.8 kg. ISMB 200 has an overall depth of 200mm, flange width of 100mm, web thickness of 5.7mm, and flange thickness of 10.8mm." 
          },
          { 
            q: "What is the difference between ISMB and ISMC?", 
            a: "ISMB (I-beam) has a symmetric I-shaped cross-section with flanges on both sides of the web, while ISMC (channel) has a C-shaped cross-section with flanges on only one side. For the same depth, ISMB carries significantly more bending load than ISMC because the symmetric flanges provide equal resistance on both sides." 
          },
          {
            q: "What is the weight of ISMB 300 per 12m piece?",
            a: "ISMB 300 weighs 44.2 kg/m, so a 12m piece weighs 44.2 × 12 = 530.4 kg. Approximately 1.88 pieces fit per tonne, meaning each half-tonne roughly corresponds to one piece. ISMB 300 has a depth of 300mm and a flange width of 140mm."
          },
          { 
            q: "Why is the actual beam weight higher than the calculated weight?", 
            a: "Steel mills have a positive rolling tolerance as per IS 1852 — typically +2.5% to +5% above nominal IS 808 weight. Mills intentionally roll slightly heavier to ensure the section meets minimum dimension requirements after cooling and straightening. Most suppliers charge actual weighbridge weight, not theoretical weight." 
          },
          { 
            q: "What is the standard supply length of an ISMB beam?", 
            a: "ISMB beams are commercially supplied in 6m, 11m, and 12m standard lengths. The 12m length is most common for structural use. For spans above 12m, beams need splice connections (bolted or welded end plates). Some mills supply 13.5m or 14m on special order, with 10–15% price premium and 4–6 weeks lead time." 
          },
          {
            q: "What is the maximum span for an ISMB beam?",
            a: "Maximum span depends on loading and deflection limits. As a rough guide for residential/commercial floors: ISMB 200 for 4–5m, ISMB 250 for 5–6m, ISMB 300 for 6–8m, ISMB 400 for 8–10m, and ISMB 500–600 for 10–12m. Actual span depends on live load, beam spacing, and permissible deflection per IS 800 (L/300 for live load, L/240 for total load)."
          },
          {
            q: "How many ISMB 250 beams fit in one tonne?",
            a: "ISMB 250 weighs 37.3 × 12 = 447.6 kg per 12m piece. One tonne accommodates 2 pieces (895.2 kg) with about 105 kg remaining — a third piece will not fit. In 6m lengths, one tonne holds 4 pieces (4 × 223.8 = 895.2 kg). This calculation is critical for truck loading and transport planning."
          },
          {
            q: "How is the load-carrying capacity of an I-beam determined?",
            a: "Under IS 800 (Limit State Method), the bending capacity is M = σ × Zxx, where σ is the permissible bending stress (0.66 × fy for compact sections) and Zxx is the section modulus from IS 808. For ISMB 250 with E250 steel: M = 0.66 × 250 × 410.5 × 10³ = 67.7 kN·m. A full design check also includes shear capacity, deflection limits, and lateral-torsional buckling."
          },
        ]}
      />

      <RelatedCalcs currentId="beam" />
    </div>
  );
}