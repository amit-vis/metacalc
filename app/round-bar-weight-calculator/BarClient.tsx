"use client";
import React, { useState, useMemo } from "react";
import { MATERIALS, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, AD, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";

export default function BarClient({ route }: { route: RouteData }) {
  const [dia, setDia] = useState("25"); const [len, setLen] = useState("1000");
  const [mat, setMat] = useState("Mild Steel (IS 2062)"); const [pcs, setPcs] = useState("1");
  
  const weight = useMemo(() => { 
    const d=MATERIALS[mat]?.density||7850, D=parseFloat(dia)/1000, L=parseFloat(len)/1000; 
    return D&&L?(Math.PI/4)*D*D*L*d:0; 
  }, [dia,len,mat]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>
      
      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <Select label="Material" value={mat} onChange={setMat} options={Object.keys(MATERIALS)} />
        <div className="grid grid-cols-2 gap-3 mt-3">
          <Input label="Diameter" unit="mm" value={dia} onChange={setDia} />
          <Input label="Length" unit="mm" value={len} onChange={setLen} />
          <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} />
        </div>
        <Result weight={weight} pieces={parseInt(pcs)||1} material={mat} />
        <Formula title="Round Bar Formula" formula="W = π/4 × D² × L × ρ" vars={[{s:"D",d:"Diameter"},{s:"L",d:"Length"},{s:"ρ",d:"Density"}]} />
      </div>
      <AD position="Below Bar Calculator" size="incontent" />
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Round Bar Weight per Meter Chart</h2>
        <div className="grid grid-cols-3 gap-2">
          {[["8mm","0.395 kg"],["10mm","0.617 kg"],["12mm","0.888 kg"],["16mm","1.578 kg"],["20mm","2.466 kg"],["25mm","3.853 kg"],["32mm","6.313 kg"],["40mm","9.865 kg"],["50mm","15.413 kg"]].map(([d,w]) => (
            <div key={d} className="p-2 rounded bg-gray-900 border border-slate-800">
              <span className="text-orange-500 font-mono text-[13px] font-bold">{d}</span>
              <span className="text-slate-400 text-[11px] ml-2">{w}</span>
            </div>
          ))}
        </div>
        <p className="mt-4">The <strong>D²/162 formula</strong> is a quick shortcut for Mild Steel round bars. Simply square the diameter in mm and divide by 162 to get the weight per meter in kg. For example, a 25mm bar: 25² / 162 = 3.858 kg/m.</p>
      </SEOBlock>
      <FAQ items={[
        { q: "What is the D²/162 formula?", a: "D²/162 is a shortcut to calculate MS round bar weight per meter. Square the diameter in mm and divide by 162." },
        { q: "Can I use this calculator for reinforcement TMT bars?", a: "Absolutely. TMT rebars used in construction have a circular cross-section, so this round bar calculator works perfectly for them. Just select Mild Steel as the material." },
{ q: "What is the standard commercial length of a round bar in India?", a: "In India, standard commercial round bars and construction rebars are typically supplied in lengths of 6 meters or 12 meters (approx. 20 or 40 feet)." },
{ q: "How do you calculate the weight of a brass or copper rod?", a: "Simply select 'Brass' or 'Copper' from the material dropdown. The tool will automatically switch the density multiplier (e.g., 8500 kg/m³ for Brass) to give you the exact weight." }
      ]} />
      <RelatedCalcs currentId="bar" />
    </div>
  );
}