"use client";
import React, { useState, useMemo } from "react";
import { CHANNEL_SIZES, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, AD, RelatedCalcs, FAQ, SEOBlock } from "@/components/ui";

export default function ChannelClient({ route }: { route: RouteData }) {
  const [size, setSize] = useState("ISMC 150"); 
  const [len, setLen] = useState("6000"); 
  const [pcs, setPcs] = useState("1");
  
  const lenNum = parseFloat(len);
  const isLenError = len !== "" && (isNaN(lenNum) || lenNum <= 0);
  const pcsNum = parseInt(pcs);
  const isPcsError = pcs !== "" && (isNaN(pcsNum) || pcsNum <= 0);

  const weight = useMemo(() => { 
    const wt = CHANNEL_SIZES[size]; 
    if (!wt || isLenError || isPcsError) return 0;
    return wt * (lenNum / 1000); 
  }, [size, lenNum, isLenError, isPcsError]);

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>
      
      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <Select label="ISMC Size" value={size} onChange={setSize} options={Object.keys(CHANNEL_SIZES).map(k => ({value:k, label:`${k} — ${CHANNEL_SIZES[k]} kg/m`}))} />
        
        <div className="grid grid-cols-2 gap-3 mt-3">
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

      {/* ── SEO BLOCK 1: How channel weight works ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">How ISMC Channel Weight Is Calculated</h2>
        <p className="mb-3">
          ISMC (Indian Standard Medium Weight Channel) sections have a C-shaped cross-section — two flanges 
          projecting from one side of the web, unlike I-beams where flanges extend on both sides. The inner root 
          radius between the web and flanges, and the tapered flange edges, mean that a simple rectangular 
          cross-section calculation will underestimate the actual weight.
        </p>
        <p className="mb-3">
          This calculator uses IS 808 standard unit weights, which account for the actual rolled geometry including 
          root radius and taper. The formula is: Total Weight (kg) = Unit Weight (kg/m) × Length (m). For example, 
          ISMC 200 has a unit weight of 22.1 kg/m, so a 6 metre piece weighs 22.1 × 6 = 132.6 kg.
        </p>
        <p className="mb-4">
          One important property of channels is that their shear centre does not coincide with the centroid — it 
          lies outside the web on the open side. A transverse load applied through the centroid will cause the 
          channel to twist unless it is laterally braced. This is why channels are often used in pairs (back-to-back 
          or toe-to-toe) or as purlins bolted to sheeting that provides continuous lateral restraint.
        </p>

        <h3 className="text-slate-300 text-[14px] font-bold mb-2">Worked Example — ISMC 150 Purlins for an Industrial Shed</h3>
        <p className="mb-2">
          An industrial shed (30m length) with purlins at 1.4m spacing on each slope — 22 purlins per slope, 
          6m purlin length:
        </p>
        <ul className="list-disc list-inside text-slate-400 text-[13px] mb-4 space-y-1">
          <li>ISMC 150 unit weight = 16.4 kg/m</li>
          <li>Weight per 6m purlin = 16.4 × 6 = 98.4 kg</li>
          <li>Total purlins = 22 × 2 slopes = 44 pieces</li>
          <li>Total purlin weight = 98.4 × 44 = <span className="text-green-400 font-bold">4,329.6 kg (4.33 tonnes)</span></li>
          <li>Add ~5% for sag rods and cleat connections ≈ 4,546 kg</li>
        </ul>
      </SEOBlock>

      {/* ── SEO BLOCK 2: Full weight chart ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">ISMC Channel Weight Chart — Complete IS 808 Reference</h2>
        <p className="mb-3">
          All standard ISMC channel sizes from ISMC 75 to ISMC 400, with depth, flange width, weight per metre, 
          and weight per standard length. These values are used for material estimation, procurement, and transport 
          planning.
        </p>
        <table className="w-full border-collapse text-[12px]">
          <thead>
            <tr className="bg-slate-900">
              {["Size", "Depth (mm)", "Flange (mm)", "kg/m", "6m (kg)", "12m (kg)", "Pcs/Tonne (6m)"].map(h => (
                <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(CHANNEL_SIZES).map(([k, v]) => {
              const depthMap: Record<string, {d:number, f:number}> = {
                "ISMC 75": {d:75, f:40}, "ISMC 100": {d:100, f:50}, "ISMC 125": {d:125, f:65},
                "ISMC 150": {d:150, f:75}, "ISMC 200": {d:200, f:75}, "ISMC 250": {d:250, f:80},
                "ISMC 300": {d:300, f:90}, "ISMC 400": {d:400, f:100},
              };
              const info = depthMap[k] || {d:0, f:0};
              const per6m = v * 6;
              const per12m = v * 12;
              const pcsPerTonne6m = Math.floor(1000 / per6m);
              return (
                <tr key={k} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-mono font-bold">{k}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{info.d}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{info.f}</td>
                  <td className="px-3 py-2 text-green-400 font-mono font-bold">{v}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{per6m.toFixed(1)}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{per12m.toFixed(1)}</td>
                  <td className="px-3 py-2 text-slate-400 font-mono">{pcsPerTonne6m}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-3 text-slate-500 text-[12px]">
          Source: IS 808:1989 (Bureau of Indian Standards). ISMC 200 and above share the same flange width 
          pattern but have increasing web thickness for higher shear capacity.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 3: Applications ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Common Applications of ISMC Channels</h2>
        <p className="mb-3">
          The primary use of ISMC channels is as roof purlins in industrial sheds. ISMC 125 to ISMC 200 are the 
          standard purlin sizes for spans of 4–7m between trusses. Purlins are bolted to the top chord of roof 
          trusses using cleat angles and support the roof sheeting (GI or colour-coated profile sheets).
        </p>
        <p className="mb-3">
          Wall girts (horizontal members supporting wall cladding) are another major application — typically 
          ISMC 100 to ISMC 150. In multi-storey buildings, channels serve as stair stringers, lift shaft framing, 
          and edge beams for composite metal deck floors. Two channels placed back-to-back with a gap form a 
          built-up I-section usable as a column or beam, commonly seen in lattice towers and portal frames.
        </p>
        <p className="mb-3">
          In mechanical and plant engineering, channels are used as equipment base frames, conveyor supports, pipe 
          rack members, and cable tray supports. The flat web allows bolting other components directly without 
          additional gusset plates. ISMC 200 and ISMC 250 are popular for skid-mounted equipment frames where 
          portability is needed.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 4: ISMC vs ISLC ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">ISMC vs ISLC — Which Channel Section to Use?</h2>
        <p className="mb-3">
          IS 808 defines two channel types: ISMC (Medium Weight) and ISLC (Light Weight). ISMC has thicker flanges 
          and web compared to ISLC of the same depth, resulting in higher weight per metre but also higher load 
          capacity. For example, ISMC 150 weighs 16.4 kg/m with 9.0mm flange thickness, while ISLC 150 weighs 
          14.4 kg/m with 7.8mm flange thickness — about 12% lighter.
        </p>
        <p className="mb-3">
          In practice, ISMC is overwhelmingly more popular and readily available at steel stockists. ISLC sections 
          are harder to source and are used only when the designer specifically needs to minimize self-weight — 
          such as long-span purlins where dead load reduction is critical, or prefabricated lightweight structures. 
          For most construction projects, specifying ISMC is the more practical and available choice.
        </p>
      </SEOBlock>

      {/* ── FAQ ── */}
      <FAQ
        items={[
          { 
            q: "What is the weight of ISMC 150 per metre?", 
            a: "ISMC 150 weighs 16.4 kg/m as per IS 808. A 6m piece weighs 98.4 kg and a 12m piece weighs 196.8 kg. ISMC 150 has a depth of 150mm, flange width of 75mm, web thickness of 5.4mm, and flange thickness of 9.0mm." 
          },
          { 
            q: "What does ISMC stand for?", 
            a: "ISMC stands for Indian Standard Medium Weight Channel. It is the standard C-channel section defined in IS 808 and manufactured under IS 2062 material specification. The 'Medium' distinguishes it from ISLC (Light Channel) which has thinner flanges and web." 
          },
          {
            q: "What is the weight of ISMC 200?",
            a: "ISMC 200 weighs 22.1 kg/m. A 6m piece weighs 132.6 kg and a 12m piece weighs 265.2 kg. ISMC 200 has a depth of 200mm but retains the same 75mm flange width as ISMC 150 — only the depth and web thickness increase."
          },
          { 
            q: "How is the total weight of an ISMC channel calculated?", 
            a: "Weight (kg) = IS 808 unit weight (kg/m) × Length (m). For example, 10 pieces of ISMC 200 at 6m each = 22.1 × 6 × 10 = 1,326 kg (1.33 tonnes). IS 808 standard weights are used instead of volume formulas because the rolled channel has root radii and tapered flanges that simple geometry cannot capture accurately." 
          },
          { 
            q: "Can I use this for imported or non-standard channels?", 
            a: "This calculator covers Indian Standard ISMC sizes only. International channels like UPN (European), MC (American AISC), or PFC (British) have different dimensions and weights. For custom folded sheet-metal channels (press-brake formed), use the Plate/Sheet calculator and calculate based on the total unfolded width, thickness, and length." 
          },
          {
            q: "Which ISMC size should I use for roof purlins?",
            a: "Purlin size depends on truss spacing (purlin span), roof slope, wind load, and sheeting type. General guidelines: ISMC 100–125 for 4–5m spans, ISMC 150 for 5–6m spans, and ISMC 175–200 for 6–7m spans. Coastal areas with high wind loads may require one size larger. These are preliminary estimates — detailed design should follow IS 800 and IS 875 (wind load code)."
          },
          {
            q: "How many ISMC 150 pieces fit in one tonne?",
            a: "At 6m length: each piece weighs 16.4 × 6 = 98.4 kg, so approximately 10 pieces per tonne (10 × 98.4 = 984 kg). At 12m length: each piece weighs 196.8 kg, so 5 pieces per tonne. Steel dealers typically sell by weight (per tonne), making this conversion essential for procurement."
          },
          {
            q: "Can a channel be used as a beam?",
            a: "Yes, but with limitations. A channel's shear centre lies outside the web on the open side, so vertical loads applied through the centroid cause the channel to twist unless laterally braced. As roof purlins, channels work well because the sheeting provides continuous bracing. For a free-standing beam without lateral support, an I-beam (ISMB) is the better choice since its shear centre coincides with the centroid."
          },
        ]}
      />
      
      <RelatedCalcs currentId="channel" />
    </div>
  );
}