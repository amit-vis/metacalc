import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us | MetaCalc.in — Free Metal Weight Calculator for India',
  description: 'Learn about MetaCalc.in — India\'s free online metal weight calculator for MS pipe, plate, round bar, TMT rebar, angle, channel & I-beam. Built for engineers, fabricators & steel traders.',
};

export default function AboutUs() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex items-center gap-2 mb-6 text-xs">
        <Link href="/" className="text-orange-500 hover:underline">Home</Link>
        <span className="text-slate-600">›</span>
        <span className="text-slate-400">About Us</span>
      </div>
      
      <h1 className="text-3xl font-extrabold text-slate-100 mb-6">About MetaCalc.in</h1>
      
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 space-y-4 text-slate-300 leading-relaxed text-sm">
        
        {/* ── Intro ── */}
        <p>
          <strong className="text-orange-500">MetaCalc.in</strong> is a free online metal weight calculator 
          built specifically for the Indian steel and construction industry. We provide fast, accurate, and 
          easy-to-use tools for calculating the weight of pipes, plates, round bars, flat bars, TMT rebars, 
          angles, channels, I-beams, bolts, hollow sections, and more — across 14+ engineering materials.
        </p>

        {/* ── Why We Built This ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">Why We Built MetaCalc.in</h2>
        <p>
          In the Indian steel market, weight estimation is a daily task for fabricators, contractors, and 
          steel traders. Yet most people still rely on manual D²/162 calculations, outdated paper charts, or 
          generic apps that don&apos;t follow Indian Standards. We saw an opportunity to build something better — 
          a purpose-built tool that is fast, mobile-friendly, and uses the correct IS standard values.
        </p>
        <p className="mt-3">
          Every calculator on MetaCalc.in uses industry-standard formulas and density values sourced from 
          published Indian Standards (IS 2062, IS 1786, IS 808, IS 1239, IS 4923). Our weight charts and 
          reference tables are cross-verified against manufacturer catalogs and BIS publications to ensure 
          accuracy.
        </p>

        {/* ── Our Mission ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">Our Mission</h2>
        <p>
          Our mission is to make metal weight calculation instant, accurate, and accessible to everyone — 
          from a site supervisor checking TMT bar quantities on his phone to a procurement manager verifying 
          a supplier&apos;s invoice on her laptop. We believe that essential engineering tools should be free and 
          available without registration, login, or hidden paywalls.
        </p>

        {/* ── What We Offer ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">What We Offer</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
          {[
            {
              icon: "⊘",
              title: "Pipe & Tube Calculator",
              desc: "Round MS/GI/SS pipes and rectangular/square hollow sections with OD, wall thickness, and length inputs."
            },
            {
              icon: "▭",
              title: "Plate & Sheet Calculator",
              desc: "Rectangular and circular plates in any material. Includes MS plate weight chart per sq. meter."
            },
            {
              icon: "●",
              title: "Round Bar & TMT Calculator",
              desc: "Solid round bars using D²/162 formula. Dedicated TMT calculator with IS 1786 standard weights and bars-per-ton chart."
            },
            {
              icon: "▬",
              title: "Flat Bar Calculator",
              desc: "MS patti weight calculation with width, thickness, and length. Supports 14+ materials."
            },
            {
              icon: "∟",
              title: "Angle, Channel & Beam",
              desc: "IS 808 standard weights for ISA angles, ISMC channels, and ISMB I-beams. Select size, enter length, get weight."
            },
            {
              icon: "🔩",
              title: "Bolt & Nut Calculator",
              desc: "Metric bolt weight M6 to M36 with optional nut and washer. ISO standard fastener weights."
            },
            {
              icon: "📏",
              title: "MS Pipe Weight Chart",
              desc: "Complete reference chart from ½″ to 12″ across SCH 10, 40, 80, and 160. Weight per meter and per 6m/12m."
            },
            {
              icon: "📊",
              title: "Density Chart & IS 808 Table",
              desc: "Metal density reference for 14 materials. Searchable IS 808 table with 100+ structural steel sections."
            },
          ].map((item, i) => (
            <div key={i} className="bg-gray-900 border border-slate-700 rounded-lg p-4">
              <span className="text-xl">{item.icon}</span>
              <h3 className="text-slate-100 font-bold mt-2 mb-1">{item.title}</h3>
              <p className="text-slate-400 text-[13px] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* ── Who We Serve ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-8 mb-2">Who Uses MetaCalc.in?</h2>
        <div className="space-y-3 mt-3">
          {[
            {
              title: "Fabricators & Manufacturers",
              desc: "For quick Bill of Materials (BOM) estimation, job costing, and material planning. Know the exact weight before ordering from the steel market."
            },
            {
              title: "Civil Contractors & Site Engineers",
              desc: "For estimating TMT bar quantities, checking steel delivery weights, and preparing material reconciliation reports."
            },
            {
              title: "Steel Traders & Dealers",
              desc: "For verifying theoretical weight against weighbridge weight, preparing quotations, and calculating transport loads."
            },
            {
              title: "Procurement & Purchase Managers",
              desc: "For verifying supplier invoices, comparing theoretical vs actual weight, and estimating material costs before placing orders."
            },
            {
              title: "Structural & Mechanical Engineers",
              desc: "For quick weight estimation during design, dead load calculation for structural analysis, and material specification."
            },
            {
              title: "Engineering Students",
              desc: "For checking assignment calculations, understanding weight formulas, and preparing project reports with accurate material data."
            },
          ].map((item, i) => (
            <div key={i} className="bg-gray-900 border border-slate-700 rounded-lg p-4">
              <h3 className="text-slate-100 font-bold mb-1">{item.title}</h3>
              <p className="text-slate-400 text-[13px] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* ── Standards We Follow ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-8 mb-2">Standards & References We Follow</h2>
        <p>
          Accuracy matters in steel weight estimation. Every value on MetaCalc.in is based on published 
          Indian and international standards:
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-gray-900">
                {["Standard", "Covers", "Used In"].map(h =>
                  <th key={h} className="px-3 py-2 text-left text-slate-500 border-b border-slate-800">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {[
                ["IS 2062", "Mild Steel — density, grades (E250, E350)", "All MS calculators"],
                ["IS 1786", "TMT bar — weight per meter, grades (Fe 500D)", "TMT Bar calculator"],
                ["IS 808", "Structural sections — ISA, ISMC, ISMB dimensions & weight", "Angle, Channel, Beam"],
                ["IS 1239", "ERW pipe — OD, wall thickness, tolerances", "Pipe calculator & chart"],
                ["IS 4923", "Hollow sections — RHS, SHS, CHS dimensions", "Hollow Section calculator"],
                ["ASTM A106", "Seamless pipe — tolerances, schedules", "Pipe calculator"],
                ["ASME B36.10", "Pipe schedules — SCH 10, 40, 80, 160 wall thickness", "Pipe chart"],
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-mono font-bold">{row[0]}</td>
                  <td className="px-3 py-2 text-slate-300">{row[1]}</td>
                  <td className="px-3 py-2 text-slate-400">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ── What Makes Us Different ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-8 mb-2">What Makes MetaCalc.in Different?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3">
          {[
            {
              icon: "🇮🇳",
              title: "Built for India",
              desc: "Uses Indian Standards (IS), Indian market sizes, and rupee-friendly units. Not a generic international tool."
            },
            {
              icon: "📱",
              title: "Mobile-First Design",
              desc: "Designed to work perfectly on phone screens — because most calculations happen at the steel shop or construction site."
            },
            {
              icon: "⚡",
              title: "Instant Results",
              desc: "No page reloads, no server calls. All calculations happen instantly in your browser as you type."
            },
            {
              icon: "🆓",
              title: "100% Free",
              desc: "No registration, no login, no premium tier. Every calculator and chart is free to use, forever."
            },
            {
              icon: "📐",
              title: "14+ Materials",
              desc: "MS, SS 304, SS 316, Aluminium, Copper, Brass, GI, Cast Iron, Carbon Steel, Titanium, and more."
            },
            {
              icon: "✅",
              title: "IS Standard Verified",
              desc: "All weight values cross-checked against BIS publications and manufacturer catalogs."
            },
          ].map((item, i) => (
            <div key={i} className="bg-gray-900 border border-slate-700 rounded-lg p-4 text-center">
              <span className="text-2xl">{item.icon}</span>
              <h3 className="text-slate-100 font-bold mt-2 mb-1 text-[13px]">{item.title}</h3>
              <p className="text-slate-400 text-[12px] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* ── Contact CTA ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-8 mb-2">Get In Touch</h2>
        <p>
          We are always looking to improve. If you have a feature request, found a calculation error, or 
          want to suggest a new calculator or material, we would love to hear from you.
        </p>
        <div className="bg-gray-900 border border-slate-700 rounded-lg p-4 mt-3 text-center max-w-sm mx-auto">
          <p className="text-slate-400 mb-2">Email us at:</p>
          <a href="mailto:supportmetacalc@gmail.com" className="text-orange-500 font-mono font-bold hover:underline text-lg">
            supportmetacalc@gmail.com
          </a>
          <p className="text-slate-500 text-xs mt-2">We usually respond within 24–48 hours.</p>
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} MetaCalc.in — Free Online Metal Weight Calculator for India
        </p>
      </div>
    </div>
  );
}