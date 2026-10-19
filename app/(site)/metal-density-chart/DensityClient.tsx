"use client";
import React from "react";
import { MATERIALS, RouteData } from "@/lib/data";
import { Breadcrumb,  SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";
import { BuyCta } from "@/components/buyctx";

export default function DensityClient({ route }: { route: RouteData }) {
  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-400 text-[13px] mb-4">{route.subtitle}</p>
      
      <div className="rounded-xl overflow-x-auto border border-slate-800">
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="bg-slate-900">
              {["Material","Density (kg/m³)","Density (g/cm³)","Relative to MS","Note"].map(h =>
                <th key={h} className="px-4 py-3 text-left text-slate-400 font-semibold border-b border-slate-800">{h}</th>
              )}
            </tr>
          </thead>
          <tbody>
            {Object.entries(MATERIALS).map(([name,data]) => (
              <tr key={name} className="border-b border-slate-800">
                <td className="px-4 py-3 flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: data.color }} />
                  <span className="text-slate-200 font-semibold">{name}</span>
                </td>
                <td className="px-4 py-3 text-orange-500 font-mono font-bold">{data.density.toLocaleString()}</td>
                <td className="px-4 py-3 text-slate-400 font-mono">{(data.density/1000).toFixed(2)}</td>
                <td className="px-4 py-3 text-slate-400 font-mono">{(data.density/7850).toFixed(2)}×</td>
                <td className="px-4 py-3 text-slate-400 text-[13px]">{data.note || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
 <BuyCta requirement="Other / Custom Requirement"/>
      {/* <AD position="Below Density Chart" size="incontent" /> */}

      {/* ── SEO BLOCK 1: Understanding density ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Understanding Metal Density</h2>
        <p className="mb-3">
          Density is the mass per unit volume of a material, expressed in kg/m³ or g/cm³. It is the fundamental 
          value required for all theoretical weight calculations — every calculator on this site uses the density 
          value from this table to convert volume into weight.
        </p>
        <p className="mb-3">
          Mild Steel at <strong className="text-orange-500">7,850 kg/m³</strong> is the most commonly referenced 
          density in Indian fabrication and construction. The popular shortcut constant 0.00785 used in MS weight 
          formulas is simply this density divided by 1,000,000 — making it possible to enter dimensions in mm 
          and get weight directly in kg.
        </p>
        <p className="mb-3">
          Values are typical densities (ASM / manufacturer datasheets); the exact figure varies slightly with alloy 
          and condition, which is why different charts show small differences (e.g. SS 304 is quoted as 7,900–8,000).
        </p>
        <p className="mb-3">
          The "Relative to MS" column shows how each material compares to Mild Steel by weight. A value of 0.34× 
          (Aluminium) means an identical part in aluminium will weigh just 34% of its MS equivalent. A value of 
          1.14× (Copper) means the same part in copper will weigh 14% more than MS.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 2: Material groups ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Density Comparison by Material Group</h2>

        <h3 className="text-slate-300 text-[14px] font-bold mt-4 mb-2">Steel Family (7,850–8,000 kg/m³)</h3>
        <p className="mb-3">
          Mild Steel (IS 2062), Carbon Steel, EN8 Carbon Steel, and GI (Galvanized Iron) all share nearly the 
          same density — 7,850 kg/m³ is used for calculations. Galvanizing adds a thin zinc layer that increases 
          weight slightly (roughly 1–3% for IS 1239 pipes, more for thin sheets) without changing the base-steel density. Cast Iron is slightly lighter at 7,200 kg/m³ due to the 
          graphite flakes in its microstructure. Stainless Steel 304 (7,930 kg/m³) and SS 316 (8,000 kg/m³) are 
          1–2% denser than MS due to their chromium and nickel content.
        </p>

        <h3 className="text-slate-300 text-[14px] font-bold mt-4 mb-2">Light Metals (2,700–4,510 kg/m³)</h3>
        <p className="mb-3">
          Aluminium 6061 at 2,700 kg/m³ is roughly one-third the density of steel — the primary reason it is 
          used in aerospace, automotive, and weight-sensitive applications. Titanium Grade 2 at 4,510 kg/m³ sits 
          between aluminium and steel — it offers strength comparable to mild steel at about 57% of the weight, making it 
          valuable in high-performance engineering and medical implants.
        </p>

        <h3 className="text-slate-300 text-[14px] font-bold mt-4 mb-2">Heavy Metals (7,130–11,340 kg/m³)</h3>
        <p className="mb-3">
          Copper (8,940 kg/m³), Brass (8,500 kg/m³), and Nickel 200 (8,890 kg/m³) are all significantly denser 
          than steel. Copper is primarily used for electrical conductors (bus bars, cables, windings) where weight 
          is secondary to conductivity. Lead at 11,340 kg/m³ is the densest metal in this table — used for 
          radiation shielding, counterweights, and battery plates. Zinc (7,130 kg/m³) is slightly lighter than 
          steel and is mainly used as a coating (galvanization) rather than as a structural material.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 3: How to use density ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">How to Use Density in Weight Calculations</h2>
        <p className="mb-3">
          The universal weight formula for any metal product is: <span className="text-sky-400 font-mono">Weight (kg) = Volume (m³) × Density (kg/m³)</span>. 
          The challenge is calculating the volume correctly for different shapes:
        </p>
        <ul className="list-disc list-inside text-slate-400 text-[13px] mb-4 space-y-1">
          <li><strong className="text-slate-300">Plate / Flat Bar:</strong> Volume = Width × Thickness × Length</li>
          <li><strong className="text-slate-300">Round Bar:</strong> Volume = π/4 × D² × Length</li>
          <li><strong className="text-slate-300">Pipe / Tube:</strong> Volume = π/4 × (OD² − ID²) × Length</li>
          <li><strong className="text-slate-300">Circle Plate:</strong> Volume = π/4 × D² × Thickness</li>
          <li><strong className="text-slate-300">Square Bar:</strong> Volume = Side² × Length</li>
          <li><strong className="text-slate-300">Hollow Section (RHS/SHS):</strong> Volume = [W×H − (W−2t)(H−2t)] × Length (sharp corners; real tubes with rounded corners are 2–4% lighter)</li>
        </ul>
        <p className="text-slate-400 text-[13px]">
          Once you have the volume in m³, multiply by the density from the table above to get the weight in kg. 
          All our calculators perform this conversion automatically — select the material and enter dimensions in mm.
        </p>

        <h3 className="text-slate-300 text-[14px] font-bold mt-4 mb-2">Unit Conversion Reference</h3>
        <p className="text-slate-400 text-[13px] mb-2">
          To convert between density units: 1 g/cm³ = 1,000 kg/m³. To convert to lb/ft³ (imperial), multiply 
          kg/m³ by 0.06243. For example, Mild Steel: 7,850 kg/m³ = 7.85 g/cm³ = 490 lb/ft³.
        </p>
      </SEOBlock>

      {/* ── FAQ ── */}
      <FAQ
        items={[
          { 
            q: "Why is density important for weight calculation?", 
            a: "Density is the mass per unit volume — it determines how heavy a given volume of material will be. A 1-metre steel pipe will weigh almost three times as much as an identical aluminium pipe because steel's density (7,850 kg/m³) is nearly three times that of aluminium (2,700 kg/m³). Without the correct density, weight calculations will be completely wrong." 
          },
          { 
            q: "What is the difference between kg/m³ and g/cm³?", 
            a: "They are different units for the same property. 1 g/cm³ = 1,000 kg/m³. For example, steel is 7.85 g/cm³ which equals 7,850 kg/m³. Engineering calculations typically use kg/m³, while material science references often use g/cm³." 
          },
          { 
            q: "Is the density of SS 304 and SS 316 the same?", 
            a: "No. SS 316 contains approximately 2–3% Molybdenum for improved corrosion resistance, making it slightly denser at 8,000 kg/m³ compared to SS 304 at 7,930 kg/m³. For the same dimensions, SS 316 will weigh about 0.9% more than SS 304." 
          },
          {
            q: "What is the density of Mild Steel in different units?",
            a: "Mild Steel (IS 2062) density: 7,850 kg/m³ = 7.85 g/cm³ = 490 lb/ft³ = 0.2836 lb/in³. The value 7,850 kg/m³ is the standard used across all IS code calculations and is the basis for the 0.00785 constant in MS weight shortcut formulas."
          },
          {
            q: "Does GI pipe have a different density than MS pipe?",
            a: "The base metal density is the same (7,850 kg/m³). The hot-dip zinc coating adds roughly 1–3% to the weight of IS 1239 GI pipes (a higher percentage on thin walls and sheets). The density listed here is for the base steel — actual GI pipe weight is slightly higher because of the coating."
          },
          {
            q: "Why is Cast Iron lighter than Mild Steel?",
            a: "Cast Iron has a density of 7,200 kg/m³ compared to 7,850 kg/m³ for MS. This is because cast iron contains 2–4% carbon in the form of graphite flakes (in grey cast iron) or spheroids (in ductile iron). These graphite inclusions have a lower density than the surrounding iron matrix, reducing the overall bulk density."
          },
          {
            q: "How do I calculate weight if my material is not listed?",
            a: "Use the closest matching material from the table, or look up the specific density from the material's datasheet. Then use any of our calculators — the weight formula is always Volume × Density. For example, Inconel 625 has a density of 8,440 kg/m³ — you could select Nickel 200 (8,890 kg/m³) as the closest option and manually adjust the result by multiplying by 8440/8890 = 0.949."
          },
          {
            q: "What is the 'Relative to MS' column?",
            a: "It shows the ratio of each material's density to Mild Steel (7,850 kg/m³). A value of 1.00 means the same weight as MS. Below 1.00 means lighter (e.g. Aluminium at 0.34× weighs 34% of MS). Above 1.00 means heavier (e.g. Copper at 1.14× weighs 14% more than MS). This ratio lets you quickly estimate how a part's weight changes when switching materials."
          },
        ]}
      />

      <RelatedCalcs currentId="density" />
    </div>
  );
}