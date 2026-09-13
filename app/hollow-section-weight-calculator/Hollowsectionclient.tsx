"use client";
import React, { useState, useMemo } from "react";
import { MATERIALS, RouteData } from "@/lib/data";
import { Breadcrumb, Select, Input, Result, Formula, AD, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";

type HollowShape = "rectangular" | "square" | "circular";

export default function HollowSectionClient({ route }: { route: RouteData }) {
  const [shape, setShape] = useState<HollowShape>("rectangular");
  const [mat, setMat] = useState("Mild Steel (IS 2062)");
  const [pcs, setPcs] = useState("1");

  const [w, setW] = useState("80");
  const [h, setH] = useState("40");
  const [t, setT] = useState("3");
  const [len, setLen] = useState("6000");

  const [od, setOd] = useState("60.3");
  const [cwt, setCwt] = useState("3.91");
  const [clen, setClen] = useState("6000");

  const wNum = parseFloat(w);
  const isWError = w !== "" && (isNaN(wNum) || wNum <= 0);
  const hNum = parseFloat(h);
  const isHError = h !== "" && (isNaN(hNum) || hNum <= 0);
  const tNum = parseFloat(t);
  const isTError = t !== "" && (isNaN(tNum) || tNum <= 0 || tNum * 2 >= Math.min(wNum || 999, shape === "square" ? (wNum || 999) : (hNum || 999)));
  const lenNum = parseFloat(len);
  const isLenError = len !== "" && (isNaN(lenNum) || lenNum <= 0);
  const odNum = parseFloat(od);
  const isOdError = od !== "" && (isNaN(odNum) || odNum <= 0);
  const cwtNum = parseFloat(cwt);
  const isCwtError = cwt !== "" && (isNaN(cwtNum) || cwtNum <= 0 || cwtNum * 2 >= odNum);
  const clenNum = parseFloat(clen);
  const isClenError = clen !== "" && (isNaN(clenNum) || clenNum <= 0);
  const pcsNum = parseInt(pcs);
  const isPcsError = pcs !== "" && (isNaN(pcsNum) || pcsNum <= 0);

  const weight = useMemo(() => {
    const d = MATERIALS[mat]?.density || 7850;
    if (shape === "circular") {
      if (isOdError || isCwtError || isClenError || isPcsError) return 0;
      const O = odNum / 1000;
      const W = cwtNum / 1000;
      const L = clenNum / 1000;
      const I = O - 2 * W;
      if (I <= 0) return 0;
      return (Math.PI / 4) * (O * O - I * I) * L * d;
    }
    if (isWError || isTError || isLenError || isPcsError) return 0;
    if (shape === "rectangular" && isHError) return 0;
    const W = wNum / 1000;
    const H = shape === "square" ? W : hNum / 1000;
    const T = tNum / 1000;
    const L = lenNum / 1000;
    if (W - 2 * T <= 0 || H - 2 * T <= 0) return 0;
    return (W * H - (W - 2 * T) * (H - 2 * T)) * L * d;
  }, [shape, wNum, hNum, tNum, lenNum, odNum, cwtNum, clenNum, mat, isWError, isHError, isTError, isLenError, isOdError, isCwtError, isClenError, isPcsError]);

  const shapeLabel = shape === "circular" ? "CHS (Circular)" : shape === "square" ? "SHS (Square)" : "RHS (Rectangular)";

  const currentInputs = shape === "circular"
    ? [{ label: "Outer Diameter", value: od, unit: "mm" }, { label: "Wall Thickness", value: cwt, unit: "mm" }, { label: "Length", value: clen, unit: "mm" }]
    : shape === "square"
    ? [{ label: "Side", value: w, unit: "mm" }, { label: "Wall Thickness", value: t, unit: "mm" }, { label: "Length", value: len, unit: "mm" }]
    : [{ label: "Width", value: w, unit: "mm" }, { label: "Height", value: h, unit: "mm" }, { label: "Wall Thickness", value: t, unit: "mm" }, { label: "Length", value: len, unit: "mm" }];

  const currentFormula = shape === "circular"
    ? "W = π/4 × (OD² − ID²) × L × ρ"
    : "W = [W×H − (W−2t)(H−2t)] × L × ρ";

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>

      <div className="rounded-xl p-5 bg-gray-900 border border-slate-800">
        <div className="flex gap-2 mb-4 flex-wrap">
          {([
            { k: "rectangular" as const, l: "▭ RHS (Rectangular)" },
            { k: "square" as const, l: "◻ SHS (Square)" },
            { k: "circular" as const, l: "⊘ CHS (Circular)" },
          ]).map(s => (
            <button key={s.k} onClick={() => setShape(s.k)}
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              style={{
                background: shape === s.k ? "#f97316" : "#1e293b",
                color: shape === s.k ? "#000" : "#94a3b8",
                border: `1.5px solid ${shape === s.k ? "#f97316" : "#334155"}`
              }}>
              {s.l}
            </button>
          ))}
        </div>

        <Select label="Material" value={mat} onChange={setMat} options={Object.keys(MATERIALS)} />

        {shape === "rectangular" && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <Input label="Width" unit="mm" value={w} onChange={setW} error={isWError} errorMessage="Must be > 0" />
            <Input label="Height" unit="mm" value={h} onChange={setH} error={isHError} errorMessage="Must be > 0" />
            <Input label="Wall Thickness" unit="mm" value={t} onChange={setT} error={isTError} errorMessage="Invalid thickness" />
            <Input label="Length" unit="mm" value={len} onChange={setLen} error={isLenError} errorMessage="Must be > 0" />
            <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Must be > 0" />
          </div>
        )}

        {shape === "square" && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <Input label="Side" unit="mm" value={w} onChange={setW} error={isWError} errorMessage="Must be > 0" />
            <Input label="Wall Thickness" unit="mm" value={t} onChange={setT} error={isTError} errorMessage="Invalid thickness" />
            <Input label="Length" unit="mm" value={len} onChange={setLen} error={isLenError} errorMessage="Must be > 0" />
            <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Must be > 0" />
          </div>
        )}

        {shape === "circular" && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <Input label="Outer Diameter" unit="mm" value={od} onChange={setOd} info="OD" error={isOdError} errorMessage="Must be > 0" />
            <Input label="Wall Thickness" unit="mm" value={cwt} onChange={setCwt} info="WT" error={isCwtError} errorMessage="Invalid thickness" />
            <Input label="Length" unit="mm" value={clen} onChange={setClen} error={isClenError} errorMessage="Must be > 0" />
            <Input label="Quantity" unit="pcs" value={pcs} onChange={setPcs} error={isPcsError} errorMessage="Must be > 0" />
          </div>
        )}

        <Result weight={weight} pieces={pcsNum || 1} material={mat}
          calcType={`${shapeLabel} Hollow Section`} category="Hollow Section" inputs={currentInputs} />
        <Formula title={`${shapeLabel} Hollow Section Formula`} formula={currentFormula}
          vars={shape === "circular"
            ? [{ s: "OD", d: "Outer Diameter" }, { s: "ID", d: "OD − 2 × Wall Thickness" }, { s: "L", d: "Length in meters" }, { s: "ρ", d: "Density in kg/m³" }]
            : [{ s: "W", d: "Width" }, { s: "H", d: "Height (= Width for SHS)" }, { s: "t", d: "Wall Thickness" }, { s: "L", d: "Length in meters" }, { s: "ρ", d: "Density in kg/m³" }]
          }
        />
      </div>

      <AD position="Below Hollow Section Calculator" size="incontent" />

      {/* ── SEO BLOCK 1: Formulas ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Hollow Section Weight Calculation — RHS, SHS & CHS</h2>
        <p>Hollow sections come in three standard shapes — RHS (Rectangular Hollow Section), SHS (Square Hollow Section), and CHS (Circular Hollow Section). The weight formula subtracts the inner void volume from the outer volume.</p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">RHS / SHS Formula</h3>
        <p>For rectangular and square tubes: <span className="text-sky-400 font-mono">Weight = [W × H − (W−2t)(H−2t)] × Length × Density</span>. This calculates the cross-sectional area of the metal only (excluding the hollow center), then multiplies by length and density.</p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">CHS Formula</h3>
        <p>For circular hollow sections (round pipes): <span className="text-sky-400 font-mono">Weight = π/4 × (OD² − ID²) × Length × Density</span>. This is mathematically identical to the standard pipe weight formula.</p>
      </SEOBlock>

      {/* ── SEO BLOCK 2: RHS Weight Chart ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">RHS (Rectangular Hollow Section) Weight Chart — Mild Steel</h2>
        <p className="mb-3">
          Rectangular hollow sections are the most versatile structural tubes in the Indian market. They are used for gate frames, door frames, trusses, and general fabrication. Below are the most commonly available RHS sizes with their weight per meter and per 6-meter length.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Size (mm)", "WT (mm)", "kg/m", "6m Weight (kg)"].map(hd => (
                  <th key={hd} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{hd}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["40×20", "2.0", "1.43", "8.58"],
                ["40×25", "2.0", "1.55", "9.30"],
                ["50×25", "2.5", "2.73", "16.38"],
                ["60×40", "2.5", "3.60", "21.60"],
                ["60×40", "3.0", "4.25", "25.50"],
                ["80×40", "2.5", "4.42", "26.52"],
                ["80×40", "3.0", "5.29", "31.74"],
                ["100×50", "3.0", "6.71", "40.26"],
                ["100×50", "4.0", "8.78", "52.68"],
                ["120×60", "3.0", "8.13", "48.78"],
                ["120×60", "4.0", "10.49", "62.94"],
                ["150×75", "4.0", "13.50", "81.00"],
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-mono font-bold">{row[0]}</td>
                  <td className="px-3 py-2 text-slate-400 font-mono">{row[1]}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{row[2]}</td>
                  <td className="px-3 py-2 text-green-400 font-mono">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SEOBlock>

      {/* ── SEO BLOCK 3: SHS Weight Chart ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">SHS (Square Hollow Section) Weight Chart — Mild Steel</h2>
        <p className="mb-3">
          Square hollow sections provide equal strength in both axes, making them ideal for columns, posts, and frames where load can come from any direction. They are commonly referred to as "square pipes" or "box pipes" in the Indian market.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Size (mm)", "WT (mm)", "kg/m", "6m Weight (kg)", "Common Use"].map(hd => (
                  <th key={hd} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{hd}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["20×20", "1.5", "0.84", "5.04", "Furniture, light frames"],
                ["25×25", "2.0", "1.36", "8.16", "Window grills, racks"],
                ["30×30", "2.0", "1.68", "10.08", "Small gates, frames"],
                ["40×40", "2.5", "2.89", "17.34", "Gates, railing"],
                ["50×50", "3.0", "4.25", "25.50", "Main gates, columns"],
                ["60×60", "3.0", "5.17", "31.02", "Structural frames"],
                ["75×75", "4.0", "8.54", "51.24", "Columns, trusses"],
                ["80×80", "4.0", "9.22", "55.32", "Heavy structural"],
                ["100×100", "4.0", "11.77", "70.62", "Industrial columns"],
                ["100×100", "6.0", "17.17", "103.02", "Heavy load-bearing"],
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-mono font-bold">{row[0]}</td>
                  <td className="px-3 py-2 text-slate-400 font-mono">{row[1]}</td>
                  <td className="px-3 py-2 text-slate-300 font-mono">{row[2]}</td>
                  <td className="px-3 py-2 text-green-400 font-mono">{row[3]}</td>
                  <td className="px-3 py-2 text-slate-400">{row[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SEOBlock>

      {/* ── SEO BLOCK 4: RHS vs SHS vs CHS ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">RHS vs SHS vs CHS — Which Hollow Section to Use?</h2>
        <p className="mb-3">
          Choosing the right type of hollow section depends on the structural requirement, aesthetic preference, and the direction of load application. Here is a practical comparison:
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-900">
                {["Property", "RHS (Rectangular)", "SHS (Square)", "CHS (Circular)"].map(hd => (
                  <th key={hd} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{hd}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Strength", "Higher in one axis", "Equal in both axes", "Equal in all directions"],
                ["Best for", "Beams, lintels, door frames", "Columns, posts, frames", "Columns, fluid lines, handrails"],
                ["Welding ease", "Easy — flat surfaces", "Easy — flat surfaces", "Harder — curved surface"],
                ["Bolting ease", "Easy — flat faces for bolts", "Easy — flat faces", "Requires saddle clamps"],
                ["Aesthetic", "Modern, rectangular profile", "Clean, symmetric", "Classic, tubular look"],
                ["IS Standard", "IS 4923", "IS 4923", "IS 1239 / IS 4923"],
                ["Cost", "Standard", "Standard", "Slightly higher for structural grade"],
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-slate-400 font-bold">{row[0]}</td>
                  <td className="px-3 py-2 text-slate-300">{row[1]}</td>
                  <td className="px-3 py-2 text-slate-300">{row[2]}</td>
                  <td className="px-3 py-2 text-slate-300">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-slate-500 text-[12px]">
          For most gate and grill fabrication in India, RHS (60×40, 80×40) is the standard choice. For columns and vertical posts, SHS (50×50, 75×75) is preferred. CHS is used when a tubular aesthetic is desired (handrails, furniture, scaffolding) or for fluid-carrying applications.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 5: IS 4923 & Manufacturing ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">IS 4923 — Indian Standard for Hollow Steel Sections</h2>
        <p className="mb-3">
          In India, hollow steel sections for structural use are covered under <strong className="text-slate-200">IS 4923</strong> (Hollow Steel Sections for Structural Use — Specification). This standard specifies the dimensions, tolerances, mechanical properties, and testing requirements for hot-formed and cold-formed square and rectangular hollow sections.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Cold-formed sections</strong> are made by bending flat steel strip into shape and welding the seam (ERW process). They are available in thinner walls (1.6mm–6mm) and are more economical for light to medium structural use. Cold-formed sections have slightly rounded corners with a corner radius approximately 2× the wall thickness.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Hot-formed sections</strong> are manufactured by heating a steel billet and forming it into the hollow shape. They have sharper corners, thicker walls (4mm–16mm), and higher structural capacity. Hot-formed sections are specified for heavy load-bearing applications and are produced by major mills like SAIL, Tata Steel, JSW, and APL Apollo.
        </p>
        <p className="mb-3">
          The weight values in this calculator are based on nominal dimensions as per IS 4923. Actual weight may vary by +/−5% due to manufacturing tolerances, corner radius, and weld seam.
        </p>
      </SEOBlock>

      <AD position="Below Hollow Section Content" size="incontent" />

      {/* ── FAQ (expanded from 6 to 12) ── */}
      <FAQ
        items={[
          {
            q: "What is the difference between a hollow section and a pipe?",
            a: "Technically, CHS (Circular Hollow Section) and round pipe are the same shape. The difference is in the standard — pipes follow IS 1239/IS 3589 with NB (Nominal Bore) designation, while CHS follows IS 4923 with OD-based designation. RHS and SHS are exclusively hollow section standards and have no pipe equivalent.",
          },
          {
            q: "How to calculate box pipe weight?",
            a: "Box pipe (rectangular or square tube) weight = [Width × Height − (Width − 2×WT) × (Height − 2×WT)] × Length × Density. Select 'RHS' or 'SHS' above and enter your dimensions. For example, a 50×50×3mm MS box pipe weighs 4.25 kg per meter.",
          },
          {
            q: "What is 80×40×3mm tube weight per meter?",
            a: "An 80×40mm rectangular tube with 3mm wall thickness in Mild Steel weighs approximately 5.29 kg per meter. For a standard 6m length, total weight is about 31.74 kg.",
          },
          {
            q: "What is 50×50×3mm square tube weight per meter?",
            a: "A 50×50mm square tube with 3mm wall thickness in Mild Steel weighs approximately 4.25 kg per meter. For a 6-meter length, the total weight is about 25.50 kg. This is one of the most commonly used sizes for gates and frames in India.",
          },
          {
            q: "Is SHS stronger than RHS?",
            a: "SHS (square) has equal strength in both axes, making it ideal for columns where load can come from any direction. RHS (rectangular) has different strength in each axis — stronger along the longer side — making it better for beams and lintels where load is primarily in one direction. Neither is universally 'stronger' — it depends on the application.",
          },
          {
            q: "What wall thickness is available in India for hollow sections?",
            a: "Standard wall thicknesses in India range from 1.6mm to 8mm for cold-formed sections and up to 16mm for hot-formed sections. Common thicknesses are 2mm, 2.5mm, 3mm, 4mm, and 5mm. For structural applications, minimum 3mm is recommended.",
          },
          {
            q: "Can I use this for GI (galvanized) hollow sections?",
            a: "Yes, select 'GI (Galvanized Iron)' from the material dropdown. The base weight calculation is the same. Actual GI hollow sections may weigh 2–5% more due to the zinc coating. GI hollow sections are commonly used for outdoor applications like fencing, greenhouse frames, and carports.",
          },
          {
            q: "What is the standard length of hollow sections in India?",
            a: "Standard supply length is 6 meters for most sizes. Some manufacturers like APL Apollo also supply in 6.1m, 7.5m, and 12m lengths on request. Custom lengths may be available on bulk orders from mills.",
          },
          {
            q: "How is hollow section weight different from solid bar weight?",
            a: "A hollow section is significantly lighter than a solid bar of the same outer dimension. For example, a 50×50×3mm SHS weighs 4.25 kg/m, while a 50mm solid square bar weighs 19.63 kg/m — the solid bar is nearly 5 times heavier. Hollow sections provide much better strength-to-weight ratio for structural applications.",
          },
          {
            q: "What is the difference between cold-formed and hot-formed hollow sections?",
            a: "Cold-formed sections are made by bending steel strip and welding (ERW), available in thinner walls (1.6–6mm) with rounded corners. Hot-formed sections are made from heated billets, have sharper corners, thicker walls (4–16mm), and higher load capacity. Cold-formed is more economical; hot-formed is used for heavy structural work.",
          },
          {
            q: "Which brands manufacture hollow sections in India?",
            a: "Major manufacturers include APL Apollo (largest in India), Tata Structura, JSW Neo Steel, SAIL, Jindal (Hissar), and Surya Roshni. APL Apollo has the widest range of sizes and is the most commonly available brand at local steel shops.",
          },
          {
            q: "Can I use hollow sections as structural columns?",
            a: "Yes, SHS and CHS are excellent for columns because they have equal strength in all directions and resist buckling effectively. IS 800 (Indian Standard for steel design) includes provisions for designing hollow section columns. For load-bearing columns, use minimum 3mm wall thickness and consult a structural engineer for sizing.",
          },
        ]}
      />

      <RelatedCalcs currentId="hollowsection" />
    </div>
  );
}