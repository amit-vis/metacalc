"use client";
import React, { useState, useMemo } from "react";
import { BOLT_DATA, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, AD, SEOBlock, RelatedCalcs, FAQ } from "@/components/ui";

export default function BoltClient({ route }: { route: RouteData }) {
  const [size, setSize] = useState("M16"); 
  const [len, setLen] = useState("50"); 
  const [pcs, setPcs] = useState("10");
  const [incNut, setIncNut] = useState(true); 
  const [incWasher, setIncWasher] = useState(true);

  // 1. लंबाई और क्वांटिटी का एरर चेक करें
  const lenNum = parseFloat(len);
  const isLenError = len !== "" && (isNaN(lenNum) || lenNum <= 0);

  const pcsNum = parseInt(pcs);
  const isPcsError = pcs !== "" && (isNaN(pcsNum) || pcsNum <= 0);

  const weight = useMemo(() => {
    const data = BOLT_DATA[size]; 
    if (!data || isLenError || isPcsError) return 0;
    const L = lenNum, n = parseInt(size.replace("M",""));
    return data.weight * (L / 50) + (incNut ? data.nut : 0) + (incWasher ? n * n * 0.00004 : 0);
  }, [size, lenNum, isLenError, isPcsError, incNut, incWasher]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>
      
      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <div className="grid grid-cols-2 gap-3">
          <Select label="Bolt Size" value={size} onChange={setSize} options={Object.keys(BOLT_DATA)} />
          <Input 
            label="Bolt Length" 
            unit="mm" 
            value={len} 
            onChange={setLen} 
            info="under head"
            error={isLenError}
            errorMessage="Length must be > 0"
          />
        </div>
        
        <div className="mt-3">
          <Input 
            label="Quantity" 
            unit="pcs" 
            value={pcs} 
            onChange={setPcs}
            error={isPcsError}
            errorMessage="Qty must be > 0"
          />
        </div>
        
        <div className="flex gap-5 mt-3">
          {[{l:"Include Nut",v:incNut,s:setIncNut},{l:"Include Washer",v:incWasher,s:setIncWasher}].map(c => (
            <label key={c.l} className="flex items-center gap-2 cursor-pointer select-none">
              <div onClick={() => c.s(!c.v)} className="w-5 h-5 rounded flex items-center justify-center border border-slate-700" style={{ background:c.v?"#f97316":"transparent", borderColor:c.v?"#f97316":"#475569" }}>
                {c.v && <span style={{ color:"#000", fontSize:11, fontWeight:900 }}>✓</span>}
              </div>
              <span style={{ color:"#94a3b8", fontSize:13 }}>{c.l}</span>
            </label>
          ))}
        </div>
        
        <Result weight={weight} pieces={pcsNum || 1} material="Carbon Steel"
          calcType="Bolt & Nut"
          category="Fastener"
          inputs={[{ label: "Bolt Size", value: size, unit: "" }, { label: "Bolt Length", value: len, unit: "mm" }, { label: "Nut", value: incNut ? "Yes" : "No", unit: "" }, { label: "Washer", value: incWasher ? "Yes" : "No", unit: "" }]}
        />
      </div>

      <AD position="Below Bolt Calculator" size="incontent" />
      
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Metric Bolt & Nut Weight Chart (M6 to M36)</h2>
        <p className="mb-3">Fastener weights cannot be calculated accurately using standard volume formulas due to thread pitching and head dimensions. We use standard ISO metric fastener weight tables for accurate BOM calculation.</p>
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="bg-slate-900">
              {["Size","Bolt (kg)","Nut (kg)","Total (kg)"].map(h => <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {Object.entries(BOLT_DATA).slice(0, 6).map(([k,v]) => (
              <tr key={k} className="border-b border-slate-800">
                <td className="px-3 py-2 text-orange-500 font-mono font-bold">{k}</td>
                <td className="px-3 py-2 text-slate-300 font-mono">{v.weight}</td>
                <td className="px-3 py-2 text-slate-300 font-mono">{v.nut}</td>
                <td className="px-3 py-2 text-green-400 font-mono">{(v.weight+v.nut).toFixed(4)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </SEOBlock>

      <FAQ
        items={[
          { q: "Does the bolt length include the head?", a: "For standard hex head bolts, the length is measured from *under the head* to the tip of the threads. Do not include the head height in your length input." },
          { q: "Are washer weights included automatically?", a: "You have a toggle option to include or exclude the washer and nut. If selected, the tool adds standard metric nut and washer weights to the final calculation." },
          { q: "What material density is used for fasteners?", a: "Standard metric bolts (like Grade 8.8 or 10.9) are made of high-tensile carbon steel, which has a density very close to standard mild steel (approximately 7840 to 7850 kg/m³)." }
        ]}
      />
      
      <RelatedCalcs currentId="bolt" />
    </div>
  );
}