"use client";
import React, { useState, useMemo } from "react";
import { CHANNEL_SIZES, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, AD, RelatedCalcs, FAQ, SEOBlock } from "@/components/ui";

export default function ChannelClient({ route }: { route: RouteData }) {
  const [size, setSize] = useState("ISMC 150"); 
  const [len, setLen] = useState("6000"); 
  const [pcs, setPcs] = useState("1");
  
  // 1. लंबाई का एरर चेक करें
  const lenNum = parseFloat(len);
  const isLenError = len !== "" && (isNaN(lenNum) || lenNum <= 0);
  const pcsNum = parseInt(pcs);
  const isPcsError = pcs !== "" && (isNaN(pcsNum) || pcsNum <= 0);

  const weight = useMemo(() => { 
    const wt = CHANNEL_SIZES[size]; 
        if (!wt || isLenError || isPcsError) return 0;
    return  wt * (lenNum / 1000); 
  }, [size, lenNum, isLenError, isPcsError]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>
      
      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <Select label="ISMC Size" value={size} onChange={setSize} options={Object.keys(CHANNEL_SIZES).map(k => ({value:k, label:`${k} — ${CHANNEL_SIZES[k]} kg/m`}))} />
        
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
          calcType="ISMC Channel"
          category="Structural"
          inputs={[{ label: "Size", value: size, unit: "" }, { label: "Length", value: len, unit: "mm" }]}
        />
      </div>

      <AD position="Below Channel" size="incontent" />
      
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">ISMC Channel Weight Chart</h2>
        <p className="mb-3">ISMC (Indian Standard Medium Weight Channel) sections are standard C-shaped structural steel profiles. Their unit weight is pre-defined by the Bureau of Indian Standards (IS 808).</p>
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="bg-slate-900">
              {["Size","kg/m","6m Weight"].map(h => <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {Object.entries(CHANNEL_SIZES).map(([k,v]) => (
              <tr key={k} className="border-b border-slate-800">
                <td className="px-3 py-2 text-orange-500 font-mono font-bold">{k}</td>
                <td className="px-3 py-2 text-slate-300 font-mono">{v}</td>
                <td className="px-3 py-2 text-slate-300 font-mono">{(v*6).toFixed(1)} kg</td>
              </tr>
            ))}
          </tbody>
        </table>
      </SEOBlock>

      <FAQ
        items={[
          { q: "What does ISMC stand for?", a: "ISMC stands for Indian Standard Medium Weight Channel. It is the most common C-channel profile used in Indian construction, structural support, and fabrication." },
          { q: "How is the total weight of an ISMC channel calculated?", a: "We use the standard sectional unit weight (kg per meter) defined by Indian Standards (IS 808) and multiply it by your inputted length." },
          { q: "Can I use this for imported or non-standard U-channels?", a: "This specific calculator is strictly for Indian Standard (ISMC) sizes. For custom folded sheet-metal channels, you should use the Plate/Sheet calculator and calculate based on the total unfolded width." }
        ]}
      />
      
      <RelatedCalcs currentId="channel" />
    </div>
  );
}