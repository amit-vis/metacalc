"use client";
import React, { useState, useMemo } from "react";
import { RouteData, IS1239_PIPES, IS1239_NOTE } from "@/lib/data";
import { Breadcrumb,  SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";
import { BuyCta } from "@/components/buyctx";

// ── Comprehensive pipe data: NB, OD, Schedules with wall thickness ──
const PIPE_DATA = [
  { nb: "½″",   nbMM: 15,  od: 21.3,  schedules: { "SCH 10": 2.11, "SCH 40": 2.77, "SCH 80": 3.73, "SCH 160": 4.78 } },
  { nb: "¾″",   nbMM: 20,  od: 26.7,  schedules: { "SCH 10": 2.11, "SCH 40": 2.87, "SCH 80": 3.91, "SCH 160": 5.56 } },
  { nb: "1″",   nbMM: 25,  od: 33.4,  schedules: { "SCH 10": 2.77, "SCH 40": 3.38, "SCH 80": 4.55, "SCH 160": 6.35 } },
  { nb: "1¼″",  nbMM: 32,  od: 42.2,  schedules: { "SCH 10": 2.77, "SCH 40": 3.56, "SCH 80": 4.85, "SCH 160": 6.35 } },
  { nb: "1½″",  nbMM: 40,  od: 48.3,  schedules: { "SCH 10": 2.77, "SCH 40": 3.68, "SCH 80": 5.08, "SCH 160": 7.14 } },
  { nb: "2″",   nbMM: 50,  od: 60.3,  schedules: { "SCH 10": 2.77, "SCH 40": 3.91, "SCH 80": 5.54, "SCH 160": 8.74 } },
  { nb: "2½″",  nbMM: 65,  od: 73.0,  schedules: { "SCH 10": 3.05, "SCH 40": 5.16, "SCH 80": 7.01, "SCH 160": 9.53 } },
  { nb: "3″",   nbMM: 80,  od: 88.9,  schedules: { "SCH 10": 3.05, "SCH 40": 5.49, "SCH 80": 7.62, "SCH 160": 11.13 } },
  { nb: "4″",   nbMM: 100, od: 114.3, schedules: { "SCH 10": 3.05, "SCH 40": 6.02, "SCH 80": 8.56, "SCH 160": 13.49 } },
  { nb: "5″",   nbMM: 125, od: 141.3, schedules: { "SCH 10": 3.40, "SCH 40": 6.55, "SCH 80": 9.53, "SCH 160": 15.88 } },
  { nb: "6″",   nbMM: 150, od: 168.3, schedules: { "SCH 10": 3.40, "SCH 40": 7.11, "SCH 80": 10.97, "SCH 160": 18.26 } },
  { nb: "8″",   nbMM: 200, od: 219.1, schedules: { "SCH 10": 3.76, "SCH 40": 8.18, "SCH 80": 12.70, "SCH 160": 23.01 } },
  { nb: "10″",  nbMM: 250, od: 273.0, schedules: { "SCH 10": 4.19, "SCH 40": 9.27, "SCH 80": 15.09, "SCH 160": 28.58 } },
  { nb: "12″",  nbMM: 300, od: 323.9, schedules: { "SCH 10": 4.57, "SCH 40": 10.31, "SCH 80": 17.48, "SCH 160": 33.32 } },
];

// SCH 10 small-bore values match ASME B36.19 "10S" (stainless) — carbon-steel availability varies.
const ALL_SCHEDULES = ["SCH 10", "SCH 40", "SCH 80", "SCH 160"];
const IS_CLASSES = [
  { key: "light", label: "Light (A)" },
  { key: "medium", label: "Medium (B)" },
  { key: "heavy", label: "Heavy (C)" },
] as const;
type IsClass = typeof IS_CLASSES[number]["key"];
const DENSITY = 7850;

function calcWeight(od: number, wt: number): number {
  const O = od / 1000, W = wt / 1000;
  const I = O - 2 * W;
  if (I <= 0) return 0;
  return (Math.PI / 4) * (O * O - I * I) * 1 * DENSITY;
}

export default function PipeChartClient({ route }: { route: RouteData }) {
  const [standard, setStandard] = useState<"IS" | "ASME">("IS");
  const [isClass, setIsClass] = useState<IsClass>("medium");
  const [schedule, setSchedule] = useState("SCH 40");
  const [lengthM, setLengthM] = useState(6);

  const lengths = [
    { label: "Per Meter", value: 1 },
    { label: "6m Pipe", value: 6 },
    { label: "12m Pipe", value: 12 },
  ];

  return (
    <div>
      <Breadcrumb page={route} />
      <h1 className="text-[22px] font-extrabold text-slate-100 mb-1">{route.h1}</h1>
      <p className="text-slate-400 text-[13px] mb-4">{route.subtitle}</p>

      {/* ── Standard Selector ── */}
      <div className="flex gap-2 mb-3 flex-wrap">
        {([["IS", "IS 1239 (India)"], ["ASME", "ASME B36.10 Schedules"]] as const).map(([k, l]) => (
          <button key={k} onClick={() => setStandard(k)}
            className="px-4 py-2 rounded-lg text-sm font-bold transition-all"
            style={{
              background: standard === k ? "#38bdf8" : "#1e293b",
              color: standard === k ? "#000" : "#94a3b8",
              border: `1.5px solid ${standard === k ? "#38bdf8" : "#334155"}`,
            }}>
            {l}
          </button>
        ))}
      </div>

      {/* ── Class / Schedule Selector ── */}
      {standard === "IS" ? (
      <div className="flex gap-2 mb-3 flex-wrap">
        {IS_CLASSES.map(c => (
          <button key={c.key} onClick={() => setIsClass(c.key)}
            className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
            style={{
              background: isClass === c.key ? "#f97316" : "#1e293b",
              color: isClass === c.key ? "#000" : "#94a3b8",
              border: `1.5px solid ${isClass === c.key ? "#f97316" : "#334155"}`,
            }}>
            {c.label}
          </button>
        ))}
      </div>
      ) : (
      <div className="flex gap-2 mb-3 flex-wrap">
        {ALL_SCHEDULES.map(s => (
          <button
            key={s}
            onClick={() => setSchedule(s)}
            className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
            style={{
              background: schedule === s ? "#f97316" : "#1e293b",
              color: schedule === s ? "#000" : "#94a3b8",
              border: `1.5px solid ${schedule === s ? "#f97316" : "#334155"}`,
            }}
          >
            {s}
          </button>
        ))}
      </div>
      )}

      {/* ── Length Selector ── */}
      <div className="flex gap-2 mb-4">
        {lengths.map(l => (
          <button
            key={l.value}
            onClick={() => setLengthM(l.value)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
            style={{
              background: lengthM === l.value ? "#0f172a" : "transparent",
              color: lengthM === l.value ? "#38bdf8" : "#64748b",
              border: `1px solid ${lengthM === l.value ? "#38bdf8" : "#334155"}`,
            }}
          >
            {l.label}
          </button>
        ))}
      </div>

      {/* ── Main Weight Table ── */}
      <div className="rounded-xl overflow-hidden border border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr className="bg-slate-900">
                {["NB", "NB (mm)", "OD (mm)", "WT (mm)", "Wt/m (kg)", `${lengthM}m Wt (kg)`].map(h => (
                  <th key={h} className="px-3 py-3 text-left text-slate-400 font-semibold border-b border-slate-800 whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {standard === "IS" ? Object.entries(IS1239_PIPES).map(([nb, p]) => {
                const c = p[isClass];
                return (
                  <tr key={nb} className="border-b border-slate-800 hover:bg-slate-900/50 transition-colors">
                    <td className="px-3 py-2.5 text-orange-500 font-mono font-bold">{p.inch}″</td>
                    <td className="px-3 py-2.5 text-slate-400 font-mono">{nb}</td>
                    <td className="px-3 py-2.5 text-slate-300 font-mono">{p.od}</td>
                    {c ? (<>
                      <td className="px-3 py-2.5 text-slate-300 font-mono">{c.t}</td>
                      <td className="px-3 py-2.5 text-slate-200 font-mono font-semibold">{c.kgPerM.toFixed(2)}</td>
                      <td className="px-3 py-2.5 text-green-400 font-mono font-bold">{(c.kgPerM * lengthM).toFixed(2)}</td>
                    </>) : (
                      <td colSpan={3} className="px-3 py-2.5 text-slate-400 text-center text-[11px]">Not listed for this class</td>
                    )}
                  </tr>
                );
              }) : PIPE_DATA.map(pipe => {
                const wt = pipe.schedules[schedule as keyof typeof pipe.schedules];
                if (!wt) return (
                  <tr key={pipe.nb} className="border-b border-slate-800">
                    <td className="px-3 py-2.5 text-orange-500 font-mono font-bold">{pipe.nb}</td>
                    <td className="px-3 py-2.5 text-slate-400 font-mono">{pipe.nbMM}</td>
                    <td className="px-3 py-2.5 text-slate-400 font-mono">{pipe.od}</td>
                    <td colSpan={3} className="px-3 py-2.5 text-slate-400 text-center text-[11px]">Not available in {schedule}</td>
                  </tr>
                );
                const weightPerM = calcWeight(pipe.od, wt);
                return (
                  <tr key={pipe.nb} className="border-b border-slate-800 hover:bg-slate-900/50 transition-colors">
                    <td className="px-3 py-2.5 text-orange-500 font-mono font-bold">{pipe.nb}</td>
                    <td className="px-3 py-2.5 text-slate-400 font-mono">{pipe.nbMM}</td>
                    <td className="px-3 py-2.5 text-slate-300 font-mono">{pipe.od}</td>
                    <td className="px-3 py-2.5 text-slate-300 font-mono">{wt}</td>
                    <td className="px-3 py-2.5 text-slate-200 font-mono font-semibold">{weightPerM.toFixed(2)}</td>
                    <td className="px-3 py-2.5 text-green-400 font-mono font-bold">{(weightPerM * lengthM).toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-slate-400 text-[11px] px-3 py-2 border-t border-slate-800">
          {standard === "IS"
            ? `IS 1239 (Part 1):2004 nominal weights. ${IS1239_NOTE}`
            : "ASME B36.10 dimensions; weight calculated at 7850 kg/m³. SCH 10 small-bore values follow B36.19 (10S)."}
        </p>
      </div>
 <BuyCta requirement="Other / Custom Requirement"/>
      {/* <AD position="Below Pipe Chart" size="incontent" /> */}

      {/* ── SEO BLOCK 1: About pipe weight chart ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">MS Pipe Weight Chart — Complete Reference</h2>
        <p className="mb-3">
          This chart covers the two systems used in India: IS 1239 (Part 1) Light, Medium and Heavy class pipes 
          from ½ inch to 6 inch — the standard for &quot;MS pipe&quot; and &quot;GI pipe&quot; in the Indian market — 
          and ASME B36.10 schedules (SCH 10, 40, 80, 160) from ½ inch to 12 inch, used on export, oil &amp; gas 
          and process-plant drawings. For schedules, the weight is calculated using the standard pipe formula: 
          <span className="text-sky-400 font-mono"> Weight/m = π/4 × (OD² − ID²) × Density</span>, where 
          ID = OD − 2 × Wall Thickness.
        </p>
        <p className="mb-3">
          For local purchase, Medium (B) class is the most commonly stocked MS/GI pipe; Heavy (C) class is 
          commonly specified for fire-fighting lines. IS 1239 classes are not the same as ASME schedules — for 
          most sizes Medium is thinner than SCH 40 and Heavy is thinner than SCH 80. Pipes above 150 NB are 
          generally supplied to IS 3589. SCH 80 and SCH 160 are used for higher-pressure industrial and process piping.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 2: NB vs OD vs Schedule ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Understanding NB, OD, and Pipe Schedule</h2>
        <p className="mb-3">
          <strong className="text-slate-200">NB (Nominal Bore)</strong> is a standard pipe size designation — it 
          is not the actual measured dimension. A "2-inch pipe" does not have a 2-inch outer diameter or a 2-inch 
          inner diameter. It is simply a label that corresponds to a standardized OD. The NB system originated in 
          the early days of pipe manufacturing and has been retained for convenience, even though it does not match 
          any physical measurement.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">OD (Outer Diameter)</strong> is the actual physical outer measurement 
          of the pipe. For a given NB size, the OD remains constant regardless of the schedule. A 2-inch pipe 
          always has an OD of 60.3mm — whether it is SCH 10 or SCH 160. What changes is the wall thickness and 
          therefore the inner bore.
        </p>
        <p className="mb-3">
          <strong className="text-slate-200">Schedule</strong> determines the wall thickness for a given OD. 
          Higher schedule = thicker wall = heavier pipe = higher pressure rating. The schedule number is derived 
          from the formula: Schedule ≈ 1000 × (Internal Pressure / Allowable Stress). In practice, you select the 
          schedule based on the working pressure and temperature of your application.
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 3: ERW vs Seamless ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">ERW Pipe vs Seamless Pipe — Weight Difference</h2>
        <p className="mb-3">
          ERW (Electric Resistance Welded) pipes are made by rolling a flat steel strip into a tube and welding 
          the seam using electric current. Seamless pipes are manufactured by piercing a solid steel billet — they 
          have no weld seam. Both types follow the same OD and wall thickness standards, so the theoretical weight 
          per metre is identical for the same size and schedule.
        </p>
        <p className="mb-3">
          In practice, seamless pipes show more piece-to-piece variation because the seamless process has a wider 
          wall-thickness tolerance (ASTM A106 allows the wall to be up to 12.5% under nominal). IS 1239 ERW pipes 
          carry a weight tolerance of −8% (Light) and −10% (Medium/Heavy).
        </p>
        <p className="mb-3">
          For weight calculation and estimation purposes, this chart applies equally to ERW and seamless MS pipes. 
          The weight values are based on nominal dimensions — actual weight at the weighbridge may vary within the 
          tolerance range specified by the relevant standard (IS 1239 / IS 3589 in India, ASTM A53 / A106 for ASME-sized pipe).
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 4: Common sizes in India ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Most Used Pipe Sizes in India</h2>
        <table className="w-full border-collapse text-[12px] mt-2">
          <thead>
            <tr className="bg-slate-900">
              {["Size", "Common Application", "Typical Class / Schedule"].map(h => (
                <th key={h} className="px-3 py-2 text-left text-slate-400 border-b border-slate-800">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["½″ – 1″", "Domestic plumbing, water connections", "IS 1239 Medium (GI)"],
              ["1¼″ – 2″", "Main water supply, fire hydrant lines, irrigation, scaffolding (40 NB)", "IS 1239 Medium / Heavy"],
              ["2½″ – 4″", "Fire-fighting mains, industrial piping, HVAC, structural columns", "IS 1239 Heavy / SCH 40"],
              ["6″ – 8″", "Water mains, process piping", "IS 1239 (6″) / IS 3589 / SCH 40"],
              ["10″ – 12″", "Large-diameter water & process lines", "IS 3589 / SCH 40 / SCH 80"],
            ].map(([size, app, sch], i) => (
              <tr key={i} className="border-b border-slate-800">
                <td className="px-3 py-2 text-orange-500 font-mono font-bold">{size}</td>
                <td className="px-3 py-2 text-slate-300">{app}</td>
                <td className="px-3 py-2 text-slate-400 font-mono">{sch}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-slate-400 text-[12px]">
          Typical guidance only — the project specification decides. Standard supply length for IS 1239 pipes 
          is 6 metres; seamless pipes are often supplied in random lengths, and 12-metre lengths are available on order.
        </p>
      </SEOBlock>

      {/* ── FAQ ── */}
      <FAQ
        items={[
          {
            q: "What is the weight of 2-inch MS pipe per meter?",
            a: "As per IS 1239, a 2-inch (50 NB, OD 60.3mm) MS pipe weighs 4.08 kg/m (Light, 2.9mm), 5.03 kg/m (Medium, 3.6mm) and 6.19 kg/m (Heavy, 4.5mm). In ASME SCH 40 (3.91mm) it weighs 5.44 kg/m and in SCH 80 (5.54mm) 7.48 kg/m.",
          },
          {
            q: "What is the difference between NB and OD?",
            a: "NB (Nominal Bore) is a standard label (like '2 inch'), not an actual measurement. OD (Outer Diameter) is the real physical dimension. A 2-inch NB pipe has an OD of 60.3mm — not 2 inches (50.8mm). The NB designation is historical and does not correspond to any measured dimension of the pipe.",
          },
          {
            q: "What is the weight of a 4-inch MS pipe per metre?",
            a: "As per IS 1239, a 4-inch (100 NB, OD 114.3mm) pipe weighs 9.75 kg/m (Light), 12.1 kg/m (Medium) and 14.4 kg/m (Heavy). In ASME SCH 40 (6.02mm) it weighs 16.07 kg/m, and in SCH 80 (8.56mm) 22.32 kg/m.",
          },
          {
            q: "Which pipe class is used for plumbing and fire-fighting in India?",
            a: "Indian specifications normally use IS 1239 classes, not ASME schedules. GI Medium (B) class is common for water supply, and Heavy (C) class is commonly specified for fire-fighting lines. IS 1239 Medium is not the same as SCH 40 (50 NB: 3.6mm vs 3.91mm). Many new homes use CPVC/PPR for internal plumbing.",
          },
          {
            q: "Is this chart valid for GI pipes?",
            a: "Yes — GI pipe uses the same IS 1239 OD and wall thickness as MS pipe. The hot-dip zinc coating adds roughly 1–3% to the bare MS weight (more for thin walls). This chart shows bare MS weight, so add about 1–3% for GI.",
          },
          {
            q: "What is the difference between ERW and seamless pipe weight?",
            a: "For the same size and wall thickness, the theoretical weight is identical. Seamless pipes have a wider wall-thickness tolerance (ASTM A106 allows up to 12.5% under nominal), so individual pieces vary more. For estimation, this chart applies to both types.",
          },
          {
            q: "Why is the actual pipe weight different from the chart?",
            a: "Real pipes are made within tolerances, so they can weigh more or less than the chart. IS 1239 allows −8% (Light) and −10% (Medium/Heavy) on weight; ASTM/ASME specs also carry a weight tolerance (roughly ±10% depending on the spec). Suppliers usually bill on actual weighbridge weight.",
          },
          {
            q: "What does SCH 40 and SCH 80 mean?",
            a: "Schedule is a wall thickness designation from ASME/ANSI B36.10. The number relates to the pressure rating: Schedule ≈ 1000 × (Design Pressure / Allowable Stress). SCH 40 is standard weight, SCH 80 is extra strong. For the same OD, higher schedule means thicker wall, smaller bore, heavier weight, and higher pressure capacity.",
          },
        ]}
      />

      <RelatedCalcs currentId="pipechart" />
    </div>
  );
}