"use client";
import React, { useState, useMemo } from "react";
import { MATERIALS, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, AD, RelatedCalcs, FAQ, SEOBlock } from "@/components/ui";

export default function FlatBarClient({ route }: { route: RouteData }) {
  const [w, setW] = useState("50"); 
  const [t, setT] = useState("6"); 
  const [len, setLen] = useState("6000");
  const [mat, setMat] = useState("Mild Steel (IS 2062)"); 
  const [pcs, setPcs] = useState("1");
  
  // 1. सभी इनपुट्स के लिए एरर चेक करें (0 या माइनस वैल्यू के लिए)
  const wNum = parseFloat(w);
  const isWError = w !== "" && (isNaN(wNum) || wNum <= 0);

  const tNum = parseFloat(t);
  const isTError = t !== "" && (isNaN(tNum) || tNum <= 0);

  const lenNum = parseFloat(len);
  const isLenError = len !== "" && (isNaN(lenNum) || lenNum <= 0);

  const pcsNum = parseInt(pcs);
  const isPcsError = pcs !== "" && (isNaN(pcsNum) || pcsNum <= 0);

  const weight = useMemo(() => { 
    if (isWError || isTError || isLenError || isPcsError) return 0;
    const d = MATERIALS[mat]?.density || 7850; 
    return (wNum / 1000) * (tNum / 1000) * (lenNum / 1000) * d; 
  }, [wNum, tNum, lenNum, mat, isWError, isTError, isLenError, isPcsError]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>
      
      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <Select label="Material" value={mat} onChange={setMat} options={Object.keys(MATERIALS)} />
        
        <div className="grid grid-cols-2 gap-3 mt-3">
          <Input 
            label="Width" 
            unit="mm" 
            value={w} 
            onChange={setW} 
            error={isWError}
            errorMessage="Must be > 0"
          />
          <Input 
            label="Thickness" 
            unit="mm" 
            value={t} 
            onChange={setT} 
            error={isTError}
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
          calcType="Flat Bar"
          category="Flat Products"
          inputs={[{ label: "Width", value: w, unit: "mm" }, { label: "Thickness", value: t, unit: "mm" }, { label: "Length", value: len, unit: "mm" }]}
        />
        <Formula title="Flat Bar Formula" formula="W = Width × Thickness × Length × ρ" vars={[{s:"W",d:"Width"},{s:"T",d:"Thickness"},{s:"L",d:"Length"},{s:"ρ",d:"Density"}]} />
      </div>

      <AD position="Below FlatBar Calculator" size="incontent" />
      
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Flat Bar Weight Calculation Formula</h2>
        <p>A flat bar (often called MS Patti in India) is calculated using the exact same logic as a metal plate. The formula is: <span className="text-sky-400 font-mono">Weight = Width × Thickness × Length × Density</span>.</p>
        <p className="mt-3">For example, if you have a 50mm wide and 6mm thick Mild Steel flat bar that is 6 meters long: <br/>
        Volume = 0.05m × 0.006m × 6m = 0.0018 m³.<br/>
        Weight = 0.0018 × 7850 kg/m³ = <strong className="text-orange-500">14.13 kg</strong>.</p>
        <p className="mt-3">This calculator automatically converts all your millimeter inputs into standard SI units to provide 100% accurate theoretical weight for fabrication estimates.</p>
      </SEOBlock>

      <FAQ
        items={[
          { q: "What is the difference between a flat bar and a plate?", a: "The mathematical formula is exactly the same! However, 'flat bars' (MS Patti) are typically narrow (e.g., 20mm to 150mm wide) and long, whereas plates are manufactured as large wide sheets." },
          { q: "How to calculate the weight of a 50x6 MS flat bar?", a: "Enter Width as 50mm and Thickness as 6mm. For a standard 1-meter length in Mild Steel, it will weigh exactly 2.355 kg." },
          { q: "Is there any standard rolling tolerance for MS flats?", a: "Yes, commercial MS flat bars can have a rolling margin (tolerance) of ±3% to 5%. This calculator provides the exact theoretical weight without taking rolling margin into account." }
        ]}
      />
      
      <RelatedCalcs currentId="flatbar" />
    </div>
  );
}