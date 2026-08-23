"use client";
import React, { useState, useMemo } from "react";
import { ANGLE_SIZES, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, AD, SEOBlock, RelatedCalcs, FAQ } from "@/components/ui";

export default function AngleClient({ route }: { route: RouteData }) {
  const [size, setSize] = useState("50x50x5"); 
  const [len, setLen] = useState("6000"); 
  const [pcs, setPcs] = useState("1");

  const lenNum = parseFloat(len);
  const isLenError = len !== "" && (isNaN(lenNum) || lenNum <= 0);
  
  const weight = useMemo(() => { 
    const wt = ANGLE_SIZES[size]; return wt ? wt*(parseFloat(len)/1000||0) : 0; 
  }, [size,len]);

  // const shareData: ShareData = {
  //   material:    size,
  //   inputs: [
  //     { label: "Length", value: len, unit: "mm" }
  //   ],
  //   unitWeight:  weight,
  //   pieces:      pcs,
  //   totalWeight: total,
  //   density:     density,
  //   costPerKg:   ppkg,
  //   totalCost:   total * ppkg,
  // };

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>
      
      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <Select label="Standard Size" value={size} onChange={setSize} options={Object.keys(ANGLE_SIZES).map(k => ({value:k, label:`${k} mm — ${ANGLE_SIZES[k]} kg/m`}))} />
        <div className="grid grid-cols-2 gap-3 mt-3">
          <Input label="Length" unit="mm" value={len} onChange={setLen} 
          error={isLenError}
          errorMessage="Length must be greater than 0"
          />
          <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} />
        </div>
        <Result weight={weight} pieces={parseInt(pcs)||1} material="Mild Steel (IS 2062)"
          calcType="MS Angle"
          category="Structural"
          inputs={[{ label: "Size", value: size, unit: "mm" }, { label: "Length", value: len, unit: "mm" }]}
        />
        {/* <ShareActions /> */}
        <Formula title="Angle Weight" formula="W = Unit Weight (kg/m) × Length (m)" vars={[{s:"Ref",d:"IS 808 Standard"}]} />
      </div>
      <AD position="Below Angle Calculator" size="incontent" />
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">IS 808 Equal Angle Weight Chart</h2>
        <p className="mb-3">Structural angles have curved inner roots, which means calculating them by simple volume formulas leads to errors. This tool uses exact unit weights defined by the <strong>Indian Standard IS 808</strong>.</p>
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="bg-slate-900">
              {["Size (mm)","Weight (kg/m)","6m Weight (kg)"].map(h => <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {Object.entries(ANGLE_SIZES).slice(0, 7).map(([k,v]) => (
              <tr key={k} className="border-b border-slate-800">
                <td className="px-3 py-2 text-orange-500 font-mono font-bold">{k}</td>
                <td className="px-3 py-2 text-slate-300 font-mono">{v}</td>
                <td className="px-3 py-2 text-slate-300 font-mono">{(v*6).toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </SEOBlock>
      <FAQ
       items={[
        { q: "What does '50x50x5' mean in an angle size?", a: "It means the structural angle has two equal legs of 50mm width each, and the uniform thickness of the metal is 5mm." },
{ q: "Are unequal angles supported in this calculator?", a: "Currently, this tool provides standard IS 808 Equal Angles (where both legs are of the same width). For unequal angles, you can manually calculate the weight using the Flat Bar tool by breaking the angle into two flat sections." },
{ q: "Why use IS 808 standard weights instead of a volume formula?", a: "Standard rolled angles have curved inner roots and rounded toes. A simple volume formula wouldn't account for these curves, so using the standard IS 808 unit weight per meter gives 100% accurate structural estimates." }
       ]}
      />
      <RelatedCalcs currentId="angle" />
    </div>
  );
}