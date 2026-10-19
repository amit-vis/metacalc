"use client";
import React, { useState, useMemo } from "react";
import { MATERIALS, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";
import { BuyCta } from "@/components/buyctx";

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
      <p className="text-slate-400 text-[13px] mb-4">{route.subtitle}</p>

      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <Select label="Material" value={mat} onChange={setMat} options={Object.keys(MATERIALS)} />

        <div className="grid grid-cols-2 gap-3 mt-3">
          <Input label="Side" unit="mm" value={side} onChange={setSide} error={isSideError} errorMessage="Must be > 0" />
          <Input label="Length" unit="mm" value={len} onChange={setLen} error={isLenError} errorMessage="Must be > 0" />
          <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Must be > 0" />
        </div>

        <Result weight={weight} pieces={pcsNum || 1} material={mat}
          calcType="Square Bar"
          category="Bar / Rod"
          inputs={[
            { label: "Side", value: side, unit: "mm" },
            { label: "Length", value: len, unit: "mm" },
          ]}
        />
        <Formula title="Square Bar Formula" formula="W = Side² × Length × ρ"
          vars={[
            { s: "Side", d: "Side dimension in meters" },
            { s: "L", d: "Length in meters" },
            { s: "ρ", d: "Material Density in kg/m³" },
          ]}
        />
        <BuyCta requirement="MS Square Bar"/>
      </div>


      {/* <AD position="Below SquareBar Calculator" size="incontent" /> */}

      {/* ── SEO BLOCK 1: Weight Chart + Shortcut (existing, improved) ── */}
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
              <span className="text-slate-400 text-[13px] ml-2">{w}</span>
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

      {/* ── SEO BLOCK 2: Understanding the Side² × 0.00785 Shortcut ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Where Does the 0.00785 Shortcut Come From?</h2>
        <p className="mb-3">
          The 0.00785 multiplier is the most commonly used shortcut for calculating MS square bar weight per meter. Here is how it is derived from the full formula:
        </p>
        <p className="mb-3 text-sky-400 font-mono text-[13px]">
          W = Side² × 1m × ρ = (S/1000)² × 1 × 7850 = S² × 7850 / 1000000 = S² × 0.00785
        </p>
        <p className="mb-3">
          So when you multiply the side dimension (in mm) squared by 0.00785, you get the weight per meter in kg. This works because the density of mild steel is 7850 kg/m³, and dividing by 1,000,000 converts mm² to m².
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">For other materials, the multiplier changes:</strong> SS 304 uses 0.00793, Aluminium 6061 uses 0.00270, Copper uses 0.00894, and Brass uses 0.00850. However, the calculator above handles all materials automatically — just select from the dropdown.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Comparison with round bar shortcut:</strong> For round bars, the equivalent shortcut is D²/162 (or D² × 0.00617). Notice that 0.00785 / 0.00617 = 1.272, which confirms the 27.3% weight difference between square and round bars of the same dimension.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 3: Square Bar vs Square Tube ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Square Bar vs Square Tube (SHS) — When to Use Which?</h2>
        <p className="mb-3">
          <strong className="text-slate-200">Square bars</strong> are solid cross-sections with no hollow center. They are used in applications where strength, weight, and machinability matter — machine keys, tool shanks, gate grills, window guards, axles, and decorative ironwork. Because they are solid, they are significantly heavier than hollow tubes of the same outer dimension.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Square tubes (SHS — Square Hollow Sections)</strong> are hollow with a defined wall thickness. They are the standard choice for structural frames, columns, trusses, furniture, and gates where strength-to-weight ratio is important. A 50×50mm square tube with 3mm wall weighs about 4.25 kg/m (rounded corners; 4.43 kg/m by the sharp-corner formula), while a 50mm solid square bar weighs 19.63 kg/m — the solid bar is roughly 4.5 times heavier.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Rule of thumb:</strong> If the application involves load-bearing structure (frames, columns, trusses), use a square tube. If the application involves machining, grinding, or needs a solid mass (keys, pins, weights, anvils), use a solid square bar. For decorative grills and gates, small solid square bars (10–16mm) are common because they are easy to bend and weld.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 4: Common Sizes & Applications in India ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Common Square Bar Sizes and Applications in India</h2>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Size (mm)", "Wt/m (kg)", "6m Wt (kg)", "Common Application"].map(h =>
                  <th key={h} className="px-3 py-2 text-left text-slate-400 border-b border-slate-800">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {[
                ["8", "0.502", "3.01", "Window grills, decorative ironwork, small gates"],
                ["10", "0.785", "4.71", "Window guards, grills, light fabrication"],
                ["12", "1.130", "6.78", "Gate grills, railing inserts, furniture"],
                ["16", "2.010", "12.06", "Gate verticals, machine parts, tool shanks"],
                ["20", "3.140", "18.84", "Heavy gates, machine keys, axle shafts"],
                ["25", "4.906", "29.44", "Structural brackets, heavy fabrication, anvils"],
                ["32", "8.038", "48.23", "Industrial machinery, heavy structural supports"],
                ["40", "12.560", "75.36", "Large machine bases, heavy structural work"],
                ["50", "19.625", "117.75", "Industrial shafts, counterweights, die blocks"],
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
        <p className="mt-3 text-slate-400 text-[12px]">
          Standard supply length for MS square bars in India is 5.5 to 6 meters. Sizes up to 25mm are readily available at local steel shops. Larger sizes (32mm and above) may need to be ordered from stockyards or rolling mills. Bright (cold-drawn) square bars are available in sizes up to 50mm for precision machining applications.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 5: Material Comparison ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Square Bar Weight Across Different Materials</h2>
        <p className="mb-3">
          The weight of a square bar changes proportionally with the material's density. Here is a comparison for a 25mm × 1-meter square bar across commonly used engineering materials:
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Material", "Density (kg/m³)", "25mm × 1m Weight", "Multiplier"].map(h =>
                  <th key={h} className="px-3 py-2 text-left text-slate-400 border-b border-slate-800">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {[
                ["Mild Steel", "7850", "4.906 kg", "× 0.00785"],
                ["SS 304", "7930", "4.956 kg", "× 0.00793"],
                ["SS 316", "8000", "5.000 kg", "× 0.00800"],
                ["Aluminium 6061", "2700", "1.688 kg", "× 0.00270"],
                ["Copper", "8940", "5.588 kg", "× 0.00894"],
                ["Brass", "8500", "5.313 kg", "× 0.00850"],
                ["Cast Iron", "7200", "4.500 kg", "× 0.00720"],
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
        <p className="mt-3 text-slate-400 text-[12px]">
          The multiplier column shows the value to use in the shortcut formula: Side² × Multiplier = kg/m. For MS, the well-known 0.00785 multiplier is simply the density (7850) divided by 1,000,000.
        </p>
      </SEOBlock>

      {/* <AD position="Below SquareBar Content" size="incontent" /> */}

      {/* ── FAQ (expanded from 4 to 10) ── */}
      <FAQ
        items={[
          {
            q: "How to calculate square bar weight per meter?",
            a: "Multiply side × side × 0.00785 (for mild steel). For example, a 25mm square bar: 25 × 25 × 0.00785 = 4.906 kg per meter. For a 6-meter piece, multiply by 6: 4.906 × 6 = 29.44 kg.",
          },
          {
            q: "What is the weight of 12mm square bar per meter?",
            a: "A 12mm MS square bar weighs 1.130 kg per meter (12 × 12 × 0.00785 = 1.130). For a standard 6-meter length, the total weight is approximately 6.78 kg. This size is commonly used for window grills, gate inserts, and decorative ironwork.",
          },
          {
            q: "What is the difference between a square bar and a square tube?",
            a: "A square bar is a solid cross-section, while a square tube (SHS — Square Hollow Section) is hollow with a wall thickness. A 50mm solid square bar weighs 19.63 kg/m, while a 50×50×3mm square tube weighs only about 4.25 kg/m. Use the Hollow Section calculator for tubes.",
          },
          {
            q: "Is a square bar heavier than a round bar of the same size?",
            a: "Yes. A square bar with side 'S' is 27.3% heavier than a round bar with diameter 'S', because the square has more cross-sectional area than the inscribed circle (ratio = 4/π = 1.273). A 25mm square bar weighs 4.91 kg/m vs 3.85 kg/m for a 25mm round bar.",
          },
          {
            q: "What are common square bar sizes available in India?",
            a: "Standard MS square bars in India range from 8mm to 100mm side, supplied in 5.5 to 6-meter commercial lengths. The most commonly stocked sizes are 10mm, 12mm, 16mm, 20mm, and 25mm. Sizes above 50mm are typically available on order from mills or large stockyards.",
          },
          {
            q: "How to calculate SS 304 square bar weight?",
            a: "Use the same formula but with SS 304 density (7930 kg/m³): Side² × 0.00793 = kg/m. A 25mm SS 304 square bar weighs 4.956 kg/m, which is about 1% heavier than MS. Select SS 304 from the material dropdown above for automatic calculation.",
          },
          {
            q: "What is the formula for square bar weight in kg per foot?",
            a: "Calculate weight per meter first (Side² × 0.00785 for MS), then multiply by 0.3048 to convert to kg/foot. For example, a 20mm square bar: 3.140 kg/m × 0.3048 = 0.957 kg/foot.",
          },
          {
            q: "Can I use square bar for structural columns?",
            a: "Solid square bars are rarely used as structural columns because they are much heavier than hollow sections for the same load capacity. A square hollow tube (SHS) provides better structural efficiency. Solid square bars are better suited for machine components, keys, pins, and decorative work where a solid cross-section is required.",
          },
          {
            q: "What is a bright square bar?",
            a: "A bright square bar is a cold-drawn square bar with a smooth, polished surface finish and tight dimensional tolerances (typically h9 or h11). It costs more than hot-rolled (black) square bar but is preferred for machining, precision keys, and visible applications where surface quality matters. The weight is the same as hot-rolled bar of the same nominal size.",
          },
          {
            q: "How many square bars of 12mm come in 1 ton?",
            a: "A 12mm × 6m MS square bar weighs approximately 6.78 kg. So 1 ton (1000 kg) contains about 147 pieces. For 12-meter lengths (13.56 kg each), 1 ton contains about 73 pieces.",
          },
        ]}
      />

      <RelatedCalcs currentId="squarebar" />
    </div>
  );
}