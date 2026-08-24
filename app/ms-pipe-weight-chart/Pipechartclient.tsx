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
const DENSITY = 7850; // MS density

function calcWeight(od: number, wt: number): number {
  const O = od / 1000, W = wt / 1000;
  const I = O - 2 * W;
  if (I <= 0) return 0;
  return (Math.PI / 4) * (O * O - I * I) * 1 * DENSITY; // per meter
}

export default function PipeChartClient({ route }: { route: RouteData }) {
  const [schedule, setSchedule] = useState("SCH 40");
  const [lengthM, setLengthM] = useState(6); // display weight for this length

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

      {/* ── Schedule Comparison for most common sizes ── */}
      <SEOBlock>
        <h2 className="text-slate-200 text-[16px] font-bold mb-3">MS Pipe Weight Chart — Complete Reference</h2>
        <p className="mb-3">
          This chart lists the theoretical weight of Mild Steel pipes from ½ inch to 12 inch across all major schedules (SCH 10, SCH 40, SCH 80, SCH 160).
          SCH 40 is the most commonly used thickness for general plumbing, water supply, and low-pressure structural applications in India.
        </p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">What is Pipe Schedule?</h3>
        <p className="mb-3">
          Pipe schedule is a standard wall thickness designation defined by ASME/ANSI B36.10. Higher schedule number means thicker wall and heavier pipe.
          For the same outer diameter (OD), a SCH 80 pipe will have a thicker wall and smaller inner bore than SCH 40.
        </p>

        <h3 className="text-slate-200 text-[14px] font-bold mt-5 mb-2">Most Used Sizes in India</h3>
        <table className="w-full border-collapse text-[12px] mt-2">
          <thead>
            <tr className="bg-slate-900">
              {["Size", "Application", "Typical Schedule"].map(h => (
                <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["½″ – 1″", "Domestic plumbing, water lines", "SCH 40 / GI Medium"],
              ["1½″ – 2″", "Main water supply, fire lines", "SCH 40"],
              ["3″ – 4″", "Industrial piping, structural", "SCH 40 / SCH 80"],
              ["6″ – 12″", "Heavy industrial, oil & gas", "SCH 40 / SCH 80 / SCH 160"],
            ].map(([size, app, sch], i) => (
              <tr key={i} className="border-b border-slate-800">
                <td className="px-3 py-2 text-orange-500 font-mono font-bold">{size}</td>
                <td className="px-3 py-2 text-slate-300">{app}</td>
                <td className="px-3 py-2 text-slate-400 font-mono">{sch}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </SEOBlock>

      <FAQ
        items={[
          {
            q: "What is the weight of 2 inch MS pipe per meter?",
            a: "A 2-inch SCH 40 MS pipe (OD 60.3mm, WT 3.91mm) weighs approximately 5.44 kg per meter. For a standard 6-meter length, the total weight is about 32.64 kg.",
          },
          {
            q: "What is the difference between NB and OD?",
            a: "NB (Nominal Bore) is a standard pipe size designation (like 2 inch), not the exact measurement. OD (Outer Diameter) is the actual physical outer diameter in mm. A 2-inch NB pipe has an actual OD of 60.3mm — they are NOT the same number.",
          },
          {
            q: "Which schedule is used for domestic plumbing in India?",
            a: "SCH 40 (or GI Medium class) is the standard for domestic water supply in India. For higher pressure applications like fire fighting lines, SCH 80 may be specified.",
          },
          {
            q: "Is this chart valid for GI pipes also?",
            a: "The OD and wall thickness are the same for MS and GI pipes. However, GI (Galvanized Iron) pipes have a zinc coating that adds approximately 2-5% to the bare MS weight. This chart shows theoretical MS weight.",
          },
          {
            q: "Why is actual pipe weight different from chart weight?",
            a: "Steel mills have a positive rolling tolerance of +5% to +10% as per IS 1239 and IS 3589 standards. This means the actual pipe may weigh slightly more than the theoretical chart weight.",
          },
        ]}
      />

      <RelatedCalcs currentId="pipechart" />
    </div>
  );
}