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
      
      {/* ── SEO BLOCK 1: How bolt weight is calculated ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">How Bolt Weight Is Calculated</h2>
        <p className="mb-3">
          Unlike round bars or plates, bolt weight cannot be calculated using simple volume × density formulas. 
          The hex head geometry, thread pitch, and shank diameter all affect the final weight. The threaded portion 
          is lighter than a solid cylinder of the same diameter because material is removed during thread cutting, 
          and the hex head adds concentrated mass at one end.
        </p>
        <p className="mb-3">
          This calculator uses standard ISO 4014 / IS 1363 metric hex bolt weights as published by fastener 
          manufacturers. The base weight corresponds to a 50mm long bolt for each size, and scales proportionally 
          with length. Nut weights follow ISO 4032 standard hex nut dimensions, and washer weights are derived 
          from the flat washer area formula: Diameter² × 0.00004 kg (approximation for standard plain washers).
        </p>
        <p className="mb-4">
          For accurate BOM (Bill of Material) and procurement estimates, always use standard weight tables rather 
          than calculating from density. The weights in this tool are for Grade 8.8 / Grade 10.9 high-tensile 
          carbon steel bolts with a density of approximately 7,840–7,850 kg/m³.
        </p>

        <h3 className="text-slate-300 text-[14px] font-bold mb-2">Worked Example — M16 × 75mm Bolt Set (100 Pieces)</h3>
        <p className="mb-2">
          For a steel structure connection requiring 100 sets of M16 × 75mm hex bolts with nuts and washers:
        </p>
        <ul className="list-disc list-inside text-slate-400 text-[13px] mb-4 space-y-1">
          <li>M16 bolt base weight (at 50mm) = 0.1003 kg</li>
          <li>Weight at 75mm = 0.1003 × (75 / 50) = 0.1505 kg per bolt</li>
          <li>M16 hex nut = 0.0374 kg</li>
          <li>M16 plain washer = 16² × 0.00004 = 0.01024 kg</li>
          <li>Total per set = 0.1505 + 0.0374 + 0.01024 = <span className="text-green-400 font-bold">0.198 kg</span></li>
          <li>100 sets = <span className="text-green-400 font-bold">19.8 kg</span></li>
        </ul>
      </SEOBlock>

      {/* ── SEO BLOCK 2: Full weight chart ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Metric Bolt & Nut Weight Chart — M6 to M36 (ISO 4014)</h2>
        <p className="mb-3">
          Standard hex bolt weight at 50mm length, hex nut weight, and combined weight for metric sizes M6 through 
          M36. Weights are per piece in kilograms following ISO 4014 (bolt) and ISO 4032 (nut) standards. For bolts 
          longer or shorter than 50mm, weight scales proportionally — a 100mm bolt weighs approximately twice the 
          listed value.
        </p>
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="bg-slate-900">
              {["Size", "Bolt (kg)", "Nut (kg)", "Bolt + Nut (kg)", "Thread Pitch (mm)"].map(h => (
                <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(BOLT_DATA).map(([k, v]) => {
              const threadPitch: Record<string,string> = {
                M6:"1.0", M8:"1.25", M10:"1.5", M12:"1.75", M16:"2.0", M20:"2.5", M24:"3.0", M30:"3.5", M36:"4.0"
              };
              return (
                <tr key={k} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-mono font-bold">{k}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{v.weight}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{v.nut}</td>
                  <td className="px-3 py-2 text-green-400 font-mono">{(v.weight + v.nut).toFixed(4)}</td>
                  <td className="px-3 py-2 text-slate-400 font-mono">{threadPitch[k] || "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-3 text-slate-500 text-[12px]">
          Note: Weights are for standard hex head bolts at 50mm length. Socket head cap screws (Allen bolts) 
          have different weights due to the cylindrical head shape. U-bolt weights depend on the bend radius 
          and cannot be derived from this table.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 3: Use cases ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">When Do You Need Bolt Weight Calculation?</h2>
        <p className="mb-3">
          Bolt weight calculation is essential in several engineering and procurement scenarios. During material 
          indenting, suppliers often quote fasteners by weight rather than per piece — knowing the total weight 
          helps verify invoices and prevent over-ordering or short supply.
        </p>
        <p className="mb-3">
          In structural steel fabrication, the BOM for a steel building or bridge includes fastener weights for 
          transportation planning and crane capacity calculations. A typical steel building connection might use 
          500–2,000 high-strength bolts, and their combined weight can reach 200–800 kg — significant enough to 
          affect logistics and rigging plans.
        </p>
        <p className="mb-3">
          For shipping and freight estimation, particularly in export orders, the total consignment weight including 
          fasteners determines the freight cost. Missing even 50 kg of bolt weight in a 10-tonne shipment can 
          cause billing discrepancies at the weighbridge.
        </p>
      </SEOBlock>

      {/* ── FAQ ── */}
      <FAQ
        items={[
          { 
            q: "Does the bolt length include the head?", 
            a: "No. For standard hex head bolts (IS 1363 / ISO 4014), the length is measured from under the head to the tip of the threads. The head height is not included. For countersunk bolts, the length includes the head since it sits flush with the surface." 
          },
          { 
            q: "What is the weight of an M16 bolt?", 
            a: "A standard M16 × 50mm hex bolt weighs approximately 0.1003 kg (100.3 grams). With a hex nut (0.0374 kg) and plain washer (0.0102 kg), the complete set weighs about 0.148 kg. For a 100mm long M16 bolt, the weight is approximately 0.2006 kg." 
          },
          { 
            q: "How do I calculate the weight of 1,000 bolts?", 
            a: "Calculate the single bolt weight using this tool, then multiply by 1,000. For example, 1,000 pieces of M12 × 40mm bolts with nuts = (0.0527 × 40/50 + 0.0195) × 1,000 ≈ 61.36 kg. Always add 2–3% margin for manufacturing tolerance." 
          },
          { 
            q: "Is there a weight difference between Grade 8.8 and Grade 10.9 bolts?", 
            a: "No. Grade 8.8 and Grade 10.9 refer to the tensile strength class, not the material density. Both grades are made from carbon steel or alloy steel with nearly identical density (~7,850 kg/m³). The difference is in heat treatment and mechanical properties, not weight." 
          },
          { 
            q: "Are washer weights included automatically?", 
            a: "No — use the 'Include Washer' toggle to add washer weight. The tool calculates standard plain washer weight using the formula: bolt diameter² × 0.00004 kg. For spring washers or lock washers, the actual weight will be slightly different." 
          },
          { 
            q: "What material density is used for fasteners?", 
            a: "Standard metric bolts (Grade 8.8, 10.9, or 12.9) are made of high-tensile carbon steel or alloy steel with a density of approximately 7,840–7,850 kg/m³. Stainless steel bolts (A2-70, A4-80) have a slightly higher density of about 7,930–8,000 kg/m³ and will weigh 1–2% more." 
          },
          { 
            q: "How do I calculate U-bolt weight?", 
            a: "U-bolt weight depends on the rod diameter, bend radius (pipe size it clamps), and straight leg length. Use the formula: Total rod length × (diameter² × 0.006165) where diameter is in mm and length in metres. Total rod length = π × bend radius + 2 × leg length." 
          },
          { 
            q: "Can I use this for anchor bolts and foundation bolts?", 
            a: "Foundation bolts (J-bolts, L-bolts) have custom lengths and bend configurations. You can approximate the weight by calculating the total rod length (including the bent portion) and applying the round bar formula: D² / 162 × length in metres. For example, a 20mm diameter foundation bolt with 500mm total length weighs approximately 20² / 162 × 0.5 = 1.235 kg." 
          },
        ]}
      />
      
      <RelatedCalcs currentId="bolt" />
    </div>
  );
}