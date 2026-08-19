"use client";
import React from "react";
import { MATERIALS, RouteData } from "@/lib/data";
import { Breadcrumb, AD, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";

export default function DensityClient({ route }: { route: RouteData }) {
  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>
      
      <div className="rounded-xl overflow-hidden border border-slate-800">
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="bg-slate-900">
              {["Material","Density (kg/m³)","Density (g/cm³)","Relative to MS"].map(h =>
                <th key={h} className="px-4 py-3 text-left text-slate-500 font-semibold border-b border-slate-800">{h}</th>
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AD position="Below Density Chart" size="incontent" />
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Understanding Metal Density</h2>
        <p>Density is the mass per unit volume of a material, expressed in kg/m³ or g/cm³. It is the absolute key value needed for all theoretical weight calculations.</p>
        <p className="mt-3">The density of Mild Steel (<strong className="text-orange-500">7,850 kg/m³</strong>) is the most commonly used reference in Indian fabrication and construction.</p>
        <p className="mt-3">Aluminium is roughly 1/3 the density of steel (2,710 vs 7,850 kg/m³), which is why it is preferred in weight-critical applications like aerospace and transportation. Heavy metals like Copper (8,940 kg/m³) and Lead (11,340 kg/m³) are significantly denser and heavier than standard steel.</p>
      </SEOBlock>
      <FAQ
      items={[{ q: "Why is density important for weight calculation?", a: "Density is the mass per unit volume. Since every metal has a different atomic structure, a 1-meter steel pipe will weigh almost three times as much as an identically sized aluminium pipe." },
{ q: "What is the difference between kg/m³ and g/cm³?", a: "They are just different units of measurement. 1 g/cm³ is exactly equal to 1000 kg/m³. For example, steel is 7.85 g/cm³ which translates to 7850 kg/m³." },
{ q: "Is the density of SS 304 and SS 316 exactly the same?", a: "No, SS 316 contains added Molybdenum for better corrosion resistance, making it slightly denser (approx. 8000 kg/m³) compared to standard SS 304 (approx. 7930 kg/m³)." }]}
      />
      <RelatedCalcs currentId="density" />
    </div>
  );
}