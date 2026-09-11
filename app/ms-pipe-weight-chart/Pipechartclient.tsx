"use client";
import React, { useState, useMemo } from "react";
import { RouteData } from "@/lib/data";
import { Breadcrumb, AD, SEOBlock, FAQ, RelatedCalcs } from "@/components/ui";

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
  { nb: "10″",  nbMM: 250, od: 273.1, schedules: { "SCH 10": 4.19, "SCH 40": 9.27, "SCH 80": 15.09, "SCH 160": 28.58 } },
  { nb: "12″",  nbMM: 300, od: 323.8, schedules: { "SCH 10": 4.57, "SCH 40": 10.31, "SCH 80": 17.48 } },
];

const ALL_SCHEDULES = ["SCH 10", "SCH 40", "SCH 80", "SCH 160"];
const DENSITY = 7850;

function calcWeight(od: number, wt: number): number {
  const O = od / 1000, W = wt / 1000;
  const I = O - 2 * W;
  if (I <= 0) return 0;
  return (Math.PI / 4) * (O * O - I * I) * 1 * DENSITY;
}

export default function PipeChartClient({ route }: { route: RouteData }) {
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
      <p className="text-slate-500 text-[13px] mb-4">{route.subtitle}</p>

      {/* ── Schedule Selector ── */}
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
                  <th key={h} className="px-3 py-3 text-left text-slate-500 font-semibold border-b border-slate-800 whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PIPE_DATA.map(pipe => {
                const wt = pipe.schedules[schedule as keyof typeof pipe.schedules];
                if (!wt) return (
                  <tr key={pipe.nb} className="border-b border-slate-800">
                    <td className="px-3 py-2.5 text-orange-500 font-mono font-bold">{pipe.nb}</td>
                    <td className="px-3 py-2.5 text-slate-400 font-mono">{pipe.nbMM}</td>
                    <td className="px-3 py-2.5 text-slate-400 font-mono">{pipe.od}</td>
                    <td colSpan={3} className="px-3 py-2.5 text-slate-600 text-center text-[11px]">Not available in {schedule}</td>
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
      </div>

      <AD position="Below Pipe Chart" size="incontent" />

      {/* ── SEO BLOCK 1: About pipe weight chart ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">MS Pipe Weight Chart — Complete Reference</h2>
        <p className="mb-3">
          This chart lists the theoretical weight of Mild Steel pipes from ½ inch to 12 inch across all major 
          schedules (SCH 10, SCH 40, SCH 80, SCH 160). The weight is calculated using the standard pipe formula: 
          <span className="text-sky-400 font-mono"> Weight/m = π/4 × (OD² − ID²) × Density</span>, where 
          ID = OD − 2 × Wall Thickness.
        </p>
        <p className="mb-3">
          SCH 40 is the most commonly used thickness for general plumbing, water supply, and low-pressure 
          structural applications in India. SCH 80 is specified for higher-pressure industrial piping, while 
          SCH 160 is used in high-pressure process plants and oil and gas applications.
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
          In practice, seamless pipes may weigh slightly more than ERW pipes of the same size because seamless 
          manufacturing has wider wall thickness tolerances (up to +12.5% as per ASTM A106). ERW pipes have tighter 
          tolerances (typically +/−10% as per IS 1239) and more uniform wall thickness.
        </p>
        <p className="mb-3">
          For weight calculation and estimation purposes, this chart applies equally to ERW and seamless MS pipes. 
          The weight values are based on nominal dimensions — actual weight at the weighbridge may vary within the 
          tolerance range specified by the relevant standard (IS 1239 for ERW, IS 3589/ASTM A106 for seamless).
        </p>
      </SEOBlock>

      {/* ── SEO BLOCK 4: Common sizes in India ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">Most Used Pipe Sizes in India</h2>
        <table className="w-full border-collapse text-[12px] mt-2">
          <thead>
            <tr className="bg-slate-900">
              {["Size", "Common Application", "Typical Schedule"].map(h => (
                <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["½″ – 1″", "Domestic plumbing, water connections, gas lines", "SCH 40 / GI Medium"],
              ["1¼″ – 2″", "Main water supply, fire hydrant lines, irrigation", "SCH 40"],
              ["2½″ – 4″", "Industrial piping, HVAC, structural columns, scaffolding", "SCH 40 / SCH 80"],
              ["6″ – 8″", "Water mains, process piping, oil and gas transmission", "SCH 40 / SCH 80"],
              ["10″ – 12″", "Large-diameter transmission, heavy industrial piping", "SCH 40 / SCH 80 / SCH 160"],
            ].map(([size, app, sch], i) => (
              <tr key={i} className="border-b border-slate-800">
                <td className="px-3 py-2 text-orange-500 font-mono font-bold">{size}</td>
                <td className="px-3 py-2 text-slate-300">{app}</td>
                <td className="px-3 py-2 text-slate-400 font-mono">{sch}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-slate-500 text-[12px]">
          Standard supply lengths in India are 6 metres (IS 1239 ERW pipes) and 5.8–6.1 metres (seamless pipes). 
          Some mills also supply 12-metre random lengths on bulk orders.
        </p>
      </SEOBlock>

      {/* ── FAQ ── */}
      <FAQ
        items={[
          {
            q: "What is the weight of 2-inch MS pipe per meter?",
            a: "A 2-inch SCH 40 MS pipe (OD 60.3mm, WT 3.91mm) weighs approximately 5.44 kg per metre. For a 6-metre length, the total weight is about 32.64 kg. In SCH 80 (WT 5.54mm), the same pipe weighs 7.48 kg/m.",
          },
          {
            q: "What is the difference between NB and OD?",
            a: "NB (Nominal Bore) is a standard label (like '2 inch'), not an actual measurement. OD (Outer Diameter) is the real physical dimension. A 2-inch NB pipe has an OD of 60.3mm — not 2 inches (50.8mm). The NB designation is historical and does not correspond to any measured dimension of the pipe.",
          },
          {
            q: "What is the weight of a 4-inch MS pipe per metre?",
            a: "A 4-inch SCH 40 pipe (OD 114.3mm, WT 6.02mm) weighs approximately 16.07 kg/m. A 6-metre piece weighs about 96.4 kg. In SCH 80 (WT 8.56mm), the same pipe weighs 22.32 kg/m.",
          },
          {
            q: "Which schedule is used for domestic plumbing in India?",
            a: "SCH 40 (equivalent to GI Medium class under IS 1239) is the standard for domestic water supply. For higher-pressure applications like fire fighting lines, SCH 80 (equivalent to GI Heavy class) may be specified. Most residential plumbing uses ½-inch to 1-inch GI or CPVC pipes.",
          },
          {
            q: "Is this chart valid for GI pipes?",
            a: "The OD and wall thickness are the same for MS and GI pipes of the same size and schedule. However, GI pipes have a hot-dip zinc coating (80–120 microns) that adds approximately 2–5% to the bare MS weight. This chart shows theoretical MS weight — for GI, add 3–5% to the listed values.",
          },
          {
            q: "What is the difference between ERW and seamless pipe weight?",
            a: "For the same size and schedule, the theoretical weight is identical. In practice, seamless pipes may weigh slightly more due to wider wall thickness tolerances (up to +12.5%). ERW pipes have more uniform walls and tighter tolerances. For estimation purposes, this chart applies to both types.",
          },
          {
            q: "Why is the actual pipe weight different from the chart?",
            a: "Steel mills have positive rolling tolerances: +5% to +10% as per IS 1239 (ERW) and up to +12.5% as per ASTM A106 (seamless). This means the actual pipe will almost always weigh slightly more than the theoretical chart value. Suppliers typically charge based on actual weighbridge weight, not theoretical weight.",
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