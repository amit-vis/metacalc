"use client";
import React, { useState, useMemo } from "react";
import { BOLT_DATA, BOLT_DIMS, BOLT_REF_LENGTH_MM, THREAD_PITCH, MATERIALS, RouteData, boltWeight, nutWeight, washerWeight } from "@/lib/data";

const FASTENER_MATERIALS = ["Carbon Steel", "Stainless Steel 304", "Stainless Steel 316", "Brass"];
import { Breadcrumb, Select, Input, Result,  SEOBlock, RelatedCalcs, FAQ } from "@/components/ui";
import { BuyCta } from "@/components/buyctx";

export default function BoltClient({ route }: { route: RouteData }) {
  const [size, setSize] = useState("M16"); 
  const [len, setLen] = useState("50"); 
  const [pcs, setPcs] = useState("10");
  const [incNut, setIncNut] = useState(true); 
  const [incWasher, setIncWasher] = useState(true);
  const [mat, setMat] = useState("Carbon Steel");

  const lenNum = parseFloat(len);
  const isLenError = len !== "" && (isNaN(lenNum) || lenNum <= 0);

  const pcsNum = parseInt(pcs);
  const isPcsError = pcs !== "" && (isNaN(pcsNum) || pcsNum <= 0);

  const weight = useMemo(() => {
    if (!BOLT_DIMS[size] || isLenError || isPcsError) return 0;
    const rho = MATERIALS[mat]?.density || 7850;
    return boltWeight(size, lenNum, rho)
      + (incNut ? nutWeight(size, rho) : 0)
      + (incWasher ? washerWeight(size, rho) : 0);
  }, [size, lenNum, mat, isLenError, isPcsError, incNut, incWasher]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-400 text-[13px] mb-4">{route.subtitle}</p>
      
      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <Select label="Material" value={mat} onChange={setMat} options={FASTENER_MATERIALS} />
        <div className="grid grid-cols-2 gap-3 mt-3">
          <Select label="Bolt Size" value={size} onChange={setSize} options={Object.keys(BOLT_DIMS)} />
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
              <div onClick={() => c.s(!c.v)} className="w-5 h-5 rounded flex items-center justify-center border border-slate-700" style={{ background:c.v?"#f97316":"transparent", borderColor:c.v?"#f97316":"#94a3b8" }}>
                {c.v && <span style={{ color:"#000", fontSize:11, fontWeight:900 }}>✓</span>}
              </div>
              <span style={{ color:"#94a3b8", fontSize:13 }}>{c.l}</span>
            </label>
          ))}
        </div>
        
        <Result weight={weight} pieces={pcsNum || 1} material={mat}
          calcType="Bolt & Nut"
          category="Fastener"
          inputs={[{ label: "Bolt Size", value: size, unit: "" }, { label: "Material", value: mat, unit: "" }, { label: "Bolt Length", value: len, unit: "mm" }, { label: "Nut", value: incNut ? "Yes" : "No", unit: "" }, { label: "Washer", value: incWasher ? "Yes" : "No", unit: "" }]}
        />
        <BuyCta requirement="Hex Bolt & Nut"/>
      </div>

      {/* <AD position="Below Bolt Calculator" size="incontent" /> */}
      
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
          This calculator works from the nominal dimensions in the standards: hex head size from ISO 4014/4017 
          (IS 1364 in India), nut size from ISO 4032, and plain washer size from ISO 7089. Bolt weight = hex head 
          volume + shank volume (π/4 × d² × length), with small allowances for chamfers and thread loss. Only the 
          shank grows with length — the head stays the same — so doubling the length does <em>not</em> double the weight. 
          Results are typically within about ±10% of manufacturer catalogue weights.
        </p>
        <p className="mb-4">
          For accurate BOM (Bill of Material) and procurement estimates, prefer the manufacturer&apos;s weight table
          where available. Property class (4.6, 8.8, 10.9) does not change weight. DIN 931/933 bolts use a larger 
          across-flats size for M10 (17mm) and M12 (19mm) than ISO (16mm and 18mm), so DIN parts of those sizes are slightly heavier.
        </p>

        <h3 className="text-slate-300 text-[14px] font-bold mb-2">Worked Example — M16 × 75mm Bolt Set (100 Pieces)</h3>
        <p className="mb-2">
          For a steel structure connection requiring 100 sets of M16 × 75mm hex bolts with nuts and washers:
        </p>
        <ul className="list-disc list-inside text-slate-400 text-[13px] mb-4 space-y-1">
          <li>Hex head (24mm A/F × 10mm high) ≈ 0.037 kg</li>
          <li>Shank = π/4 × 16² × 75mm × 7.85×10⁻⁶ (less ~3% for threads) ≈ 0.115 kg</li>
          <li>M16 × 75 bolt ≈ 0.152 kg</li>
          <li>M16 hex nut (ISO 4032) ≈ 0.0375 kg; M16 plain washer (ISO 7089, 17/30/3mm) ≈ 0.0113 kg</li>
          <li>Total per set ≈ 0.152 + 0.0375 + 0.0113 = <span className="text-green-400 font-bold">0.201 kg</span></li>
          <li>100 sets ≈ <span className="text-green-400 font-bold">20.1 kg</span></li>
        </ul>
      </SEOBlock>

      {/* ── SEO BLOCK 2: Full weight chart ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Metric Bolt, Nut &amp; Washer Weight Chart — M6 to M36</h2>
        <p className="mb-3">
          Approximate hex bolt weight at 50mm length, hex nut and plain washer weight for M6 to M36 in carbon steel, 
          calculated from ISO 4017 / ISO 4032 / ISO 7089 nominal dimensions. For other lengths, use the calculator 
          above — only the shank part changes with length.
        </p>
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="bg-slate-900">
              {["Size", `Bolt @ ${BOLT_REF_LENGTH_MM}mm (kg)`, "Nut (kg)", "Washer (kg)", "Bolt + Nut (kg)", "Thread Pitch (mm)"].map(h => (
                <th key={h} className="px-3 py-2 text-left text-slate-400 border-b border-slate-800">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(BOLT_DATA).map(([k, v]) => {
              return (
                <tr key={k} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-mono font-bold">{k}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{v.weight}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{v.nut}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{washerWeight(k).toFixed(4)}</td>
                  <td className="px-3 py-2 text-green-400 font-mono">{(v.weight + v.nut).toFixed(4)}</td>
                  <td className="px-3 py-2 text-slate-400 font-mono">{THREAD_PITCH[k] ?? "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-3 text-slate-400 text-[12px]">
          Note: Calculated nominal weights (±10% vs catalogues) for hex head bolts. Socket head cap screws (Allen bolts) 
          have different weights due to the cylindrical head shape. U-bolt weights depend on the bend radius 
          and cannot be derived from this table — see the FAQ below.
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
            a: "No. For standard hex head bolts (IS 1363 / IS 1364 / ISO 4014), the length is measured from under the head to the tip of the threads. The head height is not included. For countersunk bolts, the length includes the head since it sits flush with the surface." 
          },
          { 
            q: "What is the weight of an M16 bolt?", 
            a: "An M16 × 50mm hex bolt weighs roughly 0.11 kg (about 114 grams). With a hex nut (~0.038 kg) and plain washer (~0.011 kg), the set weighs about 0.16 kg. An M16 × 100mm bolt weighs about 0.19 kg — not double, because the head weight does not change with length." 
          },
          { 
            q: "How do I calculate the weight of 1,000 bolts?", 
            a: "Enter the size, length and quantity (1000) in the calculator. For example, 1,000 M12 × 40mm bolts (~0.050 kg each) with nuts (~0.015 kg each) come to about 65 kg. Add a small margin, and check the supplier's weight table for billing." 
          },
          { 
            q: "Is there a weight difference between Grade 8.8 and Grade 10.9 bolts?", 
            a: "No. Grade 8.8 and Grade 10.9 refer to the tensile strength class, not the material density. Both grades are made from carbon steel or alloy steel with nearly identical density (~7,850 kg/m³). The difference is in heat treatment and mechanical properties, not weight." 
          },
          { 
            q: "Are washer weights included automatically?", 
            a: "Use the 'Include Washer' toggle. The tool calculates a plain washer to ISO 7089 (normal series) dimensions — e.g. M16 washer 17mm hole, 30mm OD, 3mm thick ≈ 11 g. Spring washers, heavy washers and structural (HSFG) washers weigh differently." 
          },
          { 
            q: "What material density is used for fasteners?", 
            a: "Standard metric bolts (Grade 8.8, 10.9, or 12.9) are made of high-tensile carbon steel or alloy steel with a density of approximately 7,840–7,850 kg/m³. Stainless steel bolts (A2-70, A4-80) have a slightly higher density of about 7,930–8,000 kg/m³ and weigh 1–2% more — select the material above." 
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