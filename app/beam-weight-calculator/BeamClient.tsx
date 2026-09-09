"use client";
import React, { useState, useMemo } from "react";
import { BEAM_SIZES, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, AD, RelatedCalcs, FAQ, SEOBlock } from "@/components/ui";

export default function BeamClient({ route }: { route: RouteData }) {
  const [size, setSize] = useState("ISMB 200"); 
  const [len, setLen] = useState("6000"); 
  const [pcs, setPcs] = useState("1");
  
  // 1. लंबाई का एरर चेक करें (0, माइनस या खाली होने पर)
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
          {/* 2. यहाँ error और errorMessage पास कर दिया */}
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
      </div>
      <AD position="Below Beam" size="incontent" />
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">ISMB Beam Weight Chart</h2>
        <p className="mb-3">ISMB (Indian Standard Medium Weight Beam) are classic I-shaped joists used in heavy structural construction. This calculator multiplies your custom length with the standard IS 808 unit weights.</p>
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="bg-slate-900">
              {["Size","kg/m","6m Weight","12m Weight"].map(h => <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {Object.entries(BEAM_SIZES).slice(0, 7).map(([k,v]) => (
              <tr key={k} className="border-b border-slate-800">
                <td className="px-3 py-2 text-orange-500 font-mono font-bold">{k}</td>
                <td className="px-3 py-2 text-slate-300 font-mono">{v}</td>
                <td className="px-3 py-2 text-slate-300 font-mono">{(v*6).toFixed(1)} kg</td>
                <td className="px-3 py-2 text-slate-300 font-mono">{(v*12).toFixed(1)} kg</td>
              </tr>
            ))}
          </tbody>
        </table>
      </SEOBlock>
      <FAQ
      items={[{ q: "What is the difference between ISMB and ISMC?", a: "ISMB (Indian Standard Medium Weight Beam) has an 'I' shaped cross-section, while ISMC is a 'C' shaped channel. Beams are generally heavier and are designed to take higher vertical structural loads." },
{ q: "Why is my actual beam weight higher than the calculated weight?", a: "Steel mills have a positive rolling tolerance (usually +2% to +5%). The calculated weight is theoretical, but mills often roll beams slightly thicker to ensure they pass safety and load tests." },
{ q: "What is the standard length of an ISMB beam?", a: "Structural beams are usually supplied in standard commercial lengths of 6 meters, 11 meters, or 12 meters to fit on commercial transport trailers." }]}
      />
      <RelatedCalcs currentId="beam" />
    </div>
  );
}