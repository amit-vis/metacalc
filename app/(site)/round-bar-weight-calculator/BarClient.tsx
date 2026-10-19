"use client";
import React, { useState, useMemo } from "react";
import { MATERIALS, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";
import { BuyCta } from "@/components/buyctx";

export default function BarClient({ route }: { route: RouteData }) {
  const [dia, setDia] = useState("25"); 
  const [len, setLen] = useState("1000");
  const [mat, setMat] = useState("Mild Steel (IS 2062)"); 
  const [pcs, setPcs] = useState("1");
  
  const diaNum = parseFloat(dia);
  const isDiaError = dia !== "" && (isNaN(diaNum) || diaNum <= 0);

  const lenNum = parseFloat(len);
  const isLenError = len !== "" && (isNaN(lenNum) || lenNum <= 0);

  const pcsNum = parseInt(pcs);
  const isPcsError = pcs !== "" && (isNaN(pcsNum) || pcsNum <= 0);

  const weight = useMemo(() => { 
    if (isDiaError || isLenError || isPcsError) return 0;
    const d = MATERIALS[mat]?.density || 7850; 
    const D = diaNum / 1000;
    const L = lenNum / 1000; 
    return (Math.PI / 4) * D * D * L * d; 
  }, [diaNum, lenNum, mat, isDiaError, isLenError, isPcsError]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>
      
      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <Select label="Material" value={mat} onChange={setMat} options={Object.keys(MATERIALS)} />
        
        <div className="grid grid-cols-2 gap-3 mt-3">
          <Input 
            label="Diameter" 
            unit="mm" 
            value={dia} 
            onChange={setDia} 
            error={isDiaError}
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

        <Result weight={weight} pieces={pcsNum || 1} material={mat}
          calcType="Round Bar"
          category="Bar / Rod"
          inputs={[{ label: "Diameter", value: dia, unit: "mm" }, { label: "Length", value: len, unit: "mm" }]}
        />
        <Formula title="Round Bar Formula" formula="W = π/4 × D² × L × ρ" vars={[{s:"D",d:"Diameter"},{s:"L",d:"Length"},{s:"ρ",d:"Density"}]} />
        <BuyCta requirement="Circle / Round Plate / Disc"/>
      </div>

      {/* <AD position="Below Bar Calculator" size="incontent" /> */}
      
      {/* ── SEO BLOCK 1: Weight Chart + D²/162 (existing, improved) ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Round Bar Weight per Meter Chart (Mild Steel)</h2>
        <div className="grid grid-cols-3 gap-2">
          {[["8mm","0.395 kg"],["10mm","0.617 kg"],["12mm","0.888 kg"],["16mm","1.578 kg"],["20mm","2.466 kg"],["25mm","3.853 kg"],["32mm","6.313 kg"],["40mm","9.865 kg"],["50mm","15.413 kg"]].map(([d,w]) => (
            <div key={d} className="p-2 rounded bg-gray-900 border border-slate-800">
              <span className="text-orange-500 font-mono text-[13px] font-bold">{d}</span>
              <span className="text-slate-400 text-[11px] ml-2">{w}</span>
            </div>
          ))}
        </div>
        <p className="mt-4">The <strong className="text-slate-200">D²/162 formula</strong> is a quick shortcut for Mild Steel round bars. Simply square the diameter in mm and divide by 162 to get the weight per meter in kg. For example, a 25mm bar: 25² / 162 = 3.858 kg/m (the exact constant 162.2 gives 3.853 kg/m). This shortcut is derived from the full formula π/4 × D² × ρ, where ρ for MS is 7850 kg/m³.</p>
        <p className="mt-3">For other materials, the divisor changes based on density: roughly D²/160.5 for SS 304, D²/472 for Aluminium (2700 kg/m³), D²/142 for Copper (8940 kg/m³) and D²/150 for Brass (8500 kg/m³). However, the calculator above handles all materials automatically — just select from the dropdown.</p>
      </SEOBlock>

      {/* ── SEO BLOCK 2: D²/162 Explained in Detail ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Understanding the D²/162 Formula — Where Does 162 Come From?</h2>
        <p className="mb-3">
          The D²/162 formula is the most widely used shortcut in the Indian steel industry for quickly estimating the weight of mild steel round bars. But where does the magic number 162 come from?
        </p>
        <p className="mb-3">
          The full formula for weight per meter of a solid round bar is: <span className="text-sky-400 font-mono">W = π/4 × D² × 1m × ρ</span>. Substituting ρ = 7850 kg/m³ and converting D from mm to meters (dividing by 1000):
        </p>
        <p className="mb-3 text-sky-400 font-mono text-[13px]">
          W = π/4 × (D/1000)² × 1 × 7850 = D² × (π × 7850) / (4 × 1000000) = D² / 162.19
        </p>
        <p className="mb-3">
          Rounded to 162, this gives you the weight per meter in kg when D is in mm. Rounding 162.19 to 162 changes the result by only about 0.1%, which is far smaller than the rolling tolerance of real bars.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Quick mental math trick:</strong> For common sizes, memorize that a 10mm bar weighs about 0.617 kg/m. Since weight scales with the square of diameter, a 20mm bar (2× diameter) weighs 4× more = 2.466 kg/m, and a 40mm bar (4× diameter) weighs 16× more = 9.865 kg/m.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 3: Round Bar vs TMT Bar ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Round Bar vs TMT Bar — Weight and Application Differences</h2>
        <p className="mb-3">
          <strong className="text-slate-200">Plain round bars</strong> (also called bright bars or MS rods) have a smooth surface and are used in machining, fabrication, shafts, pins, bolts, and general engineering. They are available in hot-rolled and cold-drawn finishes. Cold-drawn bars have tighter dimensional tolerances and a smoother surface.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">TMT bars</strong> (Thermo-Mechanically Treated bars) have a ribbed surface pattern that provides better bonding with concrete. They are exclusively used as reinforcement in RCC (Reinforced Cement Concrete) construction — foundations, columns, beams, slabs, and retaining walls.
        </p>
        <p className="mb-3">
          Both have the same theoretical weight per meter for the same diameter, since the density of steel is the same (7850 kg/m³). For TMT (ribbed) bars, IS 1786 defines the nominal mass per metre from the nominal diameter using this same relation, so the D²/162 formula gives the standard nominal weight for both types. Actual TMT bars are accepted within the IS 1786 mass tolerance.
        </p>
        <p className="mb-3">
          TMT bars in India are graded by yield strength: Fe 415, Fe 500, Fe 500D (most common for residential), and Fe 550D (for high-rise and infrastructure). The grade affects strength, not weight — a 12mm Fe 500D bar weighs the same as a 12mm Fe 415 bar.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 4: Common Round Bar Sizes in India ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Common Round Bar Sizes and Their Applications in India</h2>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Diameter", "Wt/m (kg)", "6m Wt (kg)", "Common Application"].map(h =>
                  <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {[
                ["6mm", "0.222", "1.33", "Binding wire raw material, stirrups, rings"],
                ["8mm", "0.395", "2.37", "Stirrups in beams/columns, light reinforcement"],
                ["10mm", "0.617", "3.70", "Slab reinforcement, distribution bars"],
                ["12mm", "0.888", "5.33", "Slab main bars, lintel reinforcement"],
                ["16mm", "1.578", "9.47", "Beam & column reinforcement, footings"],
                ["20mm", "2.466", "14.80", "Heavy column bars, raft foundation"],
                ["25mm", "3.853", "23.12", "Large columns, retaining walls, piles"],
                ["32mm", "6.313", "37.88", "Bridge piers, heavy infrastructure"],
                ["40mm", "9.865", "59.19", "Dam construction, large bridge foundations"],
                ["50mm", "15.413", "92.48", "Shafts, heavy machinery, industrial use"],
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
        <p className="mt-3 text-slate-500 text-[12px]">
          Standard supply length for round bars in India is 6 meters for sizes up to 25mm and 6 or 12 meters for larger sizes. TMT bars are typically supplied in 12-meter lengths and can be cut to size on request. Bright (cold-drawn) bars are available in 3-meter and 6-meter lengths.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 5: Weight Calculation for Other Materials ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Round Bar Weight in Different Materials — SS, Aluminium, Copper</h2>
        <p className="mb-3">
          The same π/4 × D² × L × ρ formula applies to all materials. The only variable that changes is the density (ρ). Here is how a 25mm × 1-meter round bar compares across common engineering materials:
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Material", "Density (kg/m³)", "25mm × 1m Weight", "Relative to MS"].map(h =>
                  <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {[
                ["Mild Steel (IS 2062)", "7850", "3.853 kg", "1.00×"],
                ["Stainless Steel 304", "7930", "3.892 kg", "1.01×"],
                ["Stainless Steel 316", "8000", "3.927 kg", "1.02×"],
                ["Carbon Steel (EN8)", "7850", "3.853 kg", "1.00×"],
                ["Aluminium 6061", "2700", "1.325 kg", "0.34×"],
                ["Copper", "8940", "4.388 kg", "1.14×"],
                ["Brass", "8500", "4.172 kg", "1.08×"],
                ["Titanium Grade 2", "4510", "2.214 kg", "0.57×"],
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-bold">{row[0]}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{row[1]}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{row[2]}</td>
                  <td className="px-3 py-2 text-slate-400 font-mono">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-slate-500 text-[12px]">
          Aluminium is about one-third the weight of steel, making it ideal for aerospace and lightweight applications. Copper and brass are heavier than steel and are used for electrical conductors, plumbing fittings, and decorative work. Select any material in the calculator above to get instant results.
        </p>
      </SEOBlock>

      {/* <AD position="Below Bar Content" size="incontent" /> */}

      {/* ── FAQ (expanded from 4 to 10) ── */}
      <FAQ items={[
        { q: "What is the D²/162 formula?", a: "D²/162 is a shortcut to calculate MS round bar weight per meter. Square the diameter in mm and divide by 162. For example, a 16mm bar: 16² / 162 = 256 / 162 = 1.58 kg/m. This works only for mild steel (density 7850 kg/m³). For other materials, the divisor changes — about D²/160.5 for SS 304 and D²/472 for aluminium." },
        { q: "What is the weight of 12mm round bar per meter?", a: "A 12mm MS round bar weighs 0.888 kg per meter (12² / 162 = 0.888). For a standard 6-meter length, the total weight is about 5.33 kg. This is the same weight for both plain round bars and TMT rebar of the same diameter." },
        { q: "How many 12mm TMT bars are in 1 ton?", a: "A 12-meter length of 12mm TMT bar weighs approximately 10.66 kg. So 1 ton (1000 kg) contains about 94 pieces of 12mm × 12m TMT bars. For 6-meter lengths (5.33 kg each), 1 ton contains about 188 pieces." },
        { q: "Can I use this calculator for reinforcement TMT bars?", a: "Yes. TMT rebars have a circular cross-section with the same diameter, so this calculator gives accurate weight. IS 1786 nominal mass for TMT bars is itself based on D²/162.2, so the result matches the standard table. The actual bars are accepted within the IS 1786 mass tolerance." },
        { q: "What is the standard commercial length of a round bar in India?", a: "Standard lengths are 6 meters for sizes up to 25mm and 6 or 12 meters for larger sizes. TMT bars are typically 12 meters. Bright bars (cold-drawn) are available in 3m and 6m lengths. Custom lengths can be ordered from mills on bulk quantity." },
        { q: "How do you calculate the weight of a brass or copper rod?", a: "Use the same formula π/4 × D² × L × ρ, but with the correct density. Brass density is 8500 kg/m³ and copper is 8940 kg/m³. Simply select the material from the dropdown above. A 25mm copper rod weighs 4.388 kg/m compared to 3.853 kg/m for MS." },
        { q: "What is the difference between bright bar and black bar?", a: "Black bar (hot-rolled) has a rough, dark oxide surface and wider dimensional tolerances. Bright bar (cold-drawn) has a smooth, shiny surface with tight tolerances (h9 or h11). Both weigh the same for the same nominal diameter. Bright bars cost more and are used where surface finish and dimensional accuracy matter — shafts, pins, machined components." },
        { q: "How to convert round bar weight from kg/m to kg/foot?", a: "Multiply the kg/m value by 0.3048. For example, a 25mm MS bar weighs 3.853 kg/m, so per foot: 3.853 × 0.3048 = 1.174 kg/ft. This conversion is useful when dealing with suppliers who quote in imperial units." },
        { q: "Is EN8 round bar weight different from MS?", a: "No, EN8 carbon steel has the same density as mild steel (7850 kg/m³), so the weight per meter is identical for the same diameter. EN8 differs in carbon content (0.35–0.45% C vs 0.15–0.25% C for MS), which gives it higher hardness and strength — but not higher weight." },
        { q: "Can I calculate hexagonal bar weight with this tool?", a: "This calculator is for round (circular) bars. For hexagonal bars, the formula is different: Weight = 0.866 × S² × L × ρ / 1000000, where S is the flat-to-flat dimension in mm. A hex bar weighs about 10.3% more than a round bar whose diameter equals the hex across-flats dimension (0.866 ÷ 0.7854 ≈ 1.103), because the corners add material outside that circle." },
      ]} />
      
      <RelatedCalcs currentId="bar" />
    </div>
  );
}