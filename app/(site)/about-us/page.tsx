import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us | MetaCalc.in — Free Metal Weight Calculator for India',
  description: 'About MetaCalc.in — a free online metal weight calculator for MS pipe, plate, round bar, TMT rebar, angle, channel, I-beam and bolts, built around Indian Standards for engineers, fabricators, traders and students.',
  alternates: { canonical: 'https://www.metacalc.in/about-us' },
};

export default function AboutUs() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-6 text-xs">
        <Link href="/" className="text-orange-500 hover:underline">Home</Link>
        <span className="text-slate-400" aria-hidden>›</span>
        <span className="text-slate-400" aria-current="page">About Us</span>
      </nav>

      <h1 className="text-3xl font-extrabold text-slate-100 mb-6">About MetaCalc.in</h1>

      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 space-y-4 text-slate-300 leading-relaxed text-sm">

        <p>
          <strong className="text-orange-500">MetaCalc.in</strong> is a free online metal weight calculator
          built for the Indian steel and construction industry. It calculates the weight of pipes, plates, round bars,
          flat bars, TMT rebars, angles, channels, I-beams, hollow sections and bolts in 14 engineering materials.
        </p>

        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">Why We Built MetaCalc.in</h2>
        <p>
          In the Indian steel market, weight estimation is a daily task for fabricators, contractors and steel traders.
          Many people still rely on manual D²/162 calculations, old paper charts, or generic apps that don&apos;t use
          Indian sizes. We wanted a fast, mobile-friendly tool that uses the section sizes and classes actually sold in India.
        </p>
        <p className="mt-3">
          Weights are calculated from nominal dimensions and standard material densities (for example 7,850 kg/m³ for
          mild steel). Where an Indian Standard publishes unit weights — IS 808 for structural sections, IS 1239 for
          MS/GI pipes, IS 1786 for TMT bars — we use those tables, and we cross-check them against published manufacturer
          charts. Every calculator shows its formula so you can verify the result yourself.
        </p>

        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">Our Mission</h2>
        <p>
          To make metal weight calculation instant, transparent and accessible to everyone — from a site supervisor checking
          TMT bar quantities on a phone to a purchase manager verifying a supplier&apos;s invoice. Essential engineering
          tools should be free and usable without registration or login.
        </p>

        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">What We Offer</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
          {[
            { icon: "⊘", title: "Pipe & Tube Calculator", desc: "Round MS/GI/SS pipes plus rectangular and square tubes, with an IS 1239 Light/Medium/Heavy reference table." },
            { icon: "▭", title: "Plate & Sheet Calculator", desc: "Rectangular and circular plates in any material, with per-m² charts and chequered plate guidance." },
            { icon: "●", title: "Round Bar & TMT Calculator", desc: "Solid round bars using D²/162, and a dedicated TMT calculator with IS 1786 nominal weights and bars-per-tonne chart." },
            { icon: "▬", title: "Flat & Square Bar", desc: "MS patti and square bar weight from width/side, thickness and length, in 14 materials." },
            { icon: "∟", title: "Angle, Channel & Beam", desc: "IS 808 unit weights for equal and unequal angles, ISMC channels (plus SAIL/JSPL MC series) and ISMB beams." },
            { icon: "□", title: "Hollow Sections", desc: "RHS, SHS and CHS weight, with an option for real rounded corners or the textbook sharp-corner formula." },
            { icon: "🔩", title: "Bolt & Nut Calculator", desc: "Hex bolts M6–M36 for any length, with nut and washer, calculated from ISO 4017 / 4032 / 7089 dimensions." },
            { icon: "📏", title: "Pipe Chart & IS 808 Table", desc: "IS 1239 and ASME SCH 10/40/80/160 pipe weights, and a searchable IS 808 table of 100+ sections with I, Z and r." },
            { icon: "📌", title: "Save, Share & PDF", desc: "Save calculations on your device, compare them side by side, share on WhatsApp or download a PDF report." },
            { icon: "📊", title: "Metal Density Chart", desc: "Reference densities for 14 metals in kg/m³ and g/cm³, with comparison to mild steel." },
          ].map((item, i) => (
            <div key={i} className="bg-gray-900 border border-slate-700 rounded-lg p-4">
              <span className="text-xl" aria-hidden>{item.icon}</span>
              <h3 className="text-slate-100 font-bold mt-2 mb-1">{item.title}</h3>
              <p className="text-slate-400 text-[13px] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="text-lg font-bold text-slate-100 mt-8 mb-2">Who Uses MetaCalc.in?</h2>
        <div className="space-y-3 mt-3">
          {[
            { title: "Fabricators & Manufacturers", desc: "Quick bill of materials (BOM) estimation, job costing and material planning before ordering from the steel market." },
            { title: "Civil Contractors & Site Engineers", desc: "Estimating TMT bar quantities, checking steel delivery weights and preparing material reconciliation." },
            { title: "Steel Traders & Dealers", desc: "Comparing theoretical weight with weighbridge weight, preparing quotations and planning transport loads." },
            { title: "Procurement & Purchase Managers", desc: "Checking supplier invoices and estimating material cost before placing orders." },
            { title: "Structural & Mechanical Engineers", desc: "Quick self-weight and dead-load estimates, and section properties for preliminary design." },
            { title: "Engineering Students", desc: "Checking assignment calculations and learning where the standard formulas come from." },
          ].map((item, i) => (
            <div key={i} className="bg-gray-900 border border-slate-700 rounded-lg p-4">
              <h3 className="text-slate-100 font-bold mb-1">{item.title}</h3>
              <p className="text-slate-400 text-[13px] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="text-lg font-bold text-slate-100 mt-8 mb-2">Standards &amp; References We Use</h2>
        <p>Our reference data comes from these Indian and international standards:</p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-gray-900">
                {["Standard", "Covers", "Used In"].map(h =>
                  <th key={h} className="px-3 py-2 text-left text-slate-400 border-b border-slate-800">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {[
                ["IS 2062", "Structural steel grades (E250, E350 …); MS weights use the standard density of 7,850 kg/m³", "All MS calculators"],
                ["IS 808", "Beam, channel and angle sections — dimensions, mass and properties (1989 tables; 2021 is current)", "Angle, Channel, Beam, IS 808 table"],
                ["IS 1786", "TMT bars — nominal mass per metre, grades Fe 415 to Fe 600", "TMT Bar calculator"],
                ["IS 1239 (Part 1)", "MS/GI pipes — OD, wall thickness, Light/Medium/Heavy classes, tolerances", "Pipe calculator & chart"],
                ["IS 4923 / IS 1161", "Square & rectangular hollow sections / circular structural tubes", "Hollow Section calculator"],
                ["IS 1852", "Rolling and cutting tolerances for hot-rolled products", "Tolerance notes"],
                ["ASME B36.10", "Pipe schedules — SCH 10, 40, 80, 160 wall thickness", "Pipe chart"],
                ["ISO 4017 / 4032 / 7089", "Hex bolt, hex nut and plain washer dimensions", "Bolt calculator"],
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800">
                  <td className="px-3 py-2 text-orange-500 font-mono font-bold whitespace-nowrap">{row[0]}</td>
                  <td className="px-3 py-2 text-slate-300">{row[1]}</td>
                  <td className="px-3 py-2 text-slate-400">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-slate-400 text-[12px] mt-2">
          MetaCalc.in is an independent website and is not affiliated with or endorsed by the Bureau of Indian Standards (BIS) or any steel producer.
        </p>

        <h2 className="text-lg font-bold text-slate-100 mt-8 mb-2">What Makes MetaCalc.in Different?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3">
          {[
            { icon: "🇮🇳", title: "Built for India", desc: "Indian Standard sizes, IS 1239 pipe classes, ISMB/ISMC sections and rupee cost estimates." },
            { icon: "📱", title: "Mobile-First", desc: "Designed for phone screens — because most calculations happen at the steel shop or site." },
            { icon: "⚡", title: "Instant Results", desc: "Calculations run in your browser as you type; no sign-up needed." },
            { icon: "🆓", title: "Free to Use", desc: "Every calculator and chart is free. The site is supported by advertising." },
            { icon: "📐", title: "Formulas Shown", desc: "Each tool shows the formula and assumptions, so results can be checked by hand." },
            { icon: "🔍", title: "Checked Data", desc: "Reference tables are cross-checked against published standards and mill charts, and reported errors are corrected." },
          ].map((item, i) => (
            <div key={i} className="bg-gray-900 border border-slate-700 rounded-lg p-4 text-center">
              <span className="text-2xl" aria-hidden>{item.icon}</span>
              <h3 className="text-slate-100 font-bold mt-2 mb-1 text-[13px]">{item.title}</h3>
              <p className="text-slate-400 text-[12px] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="text-lg font-bold text-slate-100 mt-8 mb-2">Accuracy &amp; Limitations</h2>
        <p>
          All results are theoretical. Real steel is rolled within tolerances, so weighbridge weight can be a few percent
          above or below our figures, and cost estimates use indicative rates that change daily. Use MetaCalc.in for
          estimation and planning; for structural design or billing, confirm values from the applicable standard,
          the mill test certificate or your supplier. See our <Link href="/disclaimer" className="text-orange-500 hover:underline">Disclaimer</Link>.
        </p>

        <h2 className="text-lg font-bold text-slate-100 mt-8 mb-2">Get In Touch</h2>
        <p>
          Found a calculation error, or want a new calculator or material? We&apos;d love to hear from you.
        </p>
        <div className="bg-gray-900 border border-slate-700 rounded-lg p-4 mt-3 text-center max-w-sm mx-auto">
          <p className="text-slate-400 mb-2">Email us at:</p>
          <a href="mailto:support@metacalc.in" className="text-orange-500 font-mono font-bold hover:underline text-lg break-all">
            support@metacalc.in
          </a>
          <p className="text-slate-400 text-xs mt-2">We usually respond within 24–48 hours.</p>
        </div>

        {/* ── Business identity ── */}
        <div className="bg-gray-900 border border-slate-700 rounded-lg p-4 mt-4 text-center max-w-sm mx-auto">
          <p className="text-slate-100 font-bold">METACALC</p>
          <p className="text-slate-400 text-[11px] mb-2">Proprietorship · Micro Enterprise (Udyam Registered)</p>
          <p className="text-slate-400 text-[12px] leading-relaxed">
            Gram Khurahuriya, Post Devkhaira,<br />
            Rohtas, Bihar – 821115, India
          </p>
          <p className="text-slate-400 text-[11px] mt-2">
            Udyam Reg. No: <span className="text-slate-300 font-mono">UDYAM-BR-28-0058765</span>
          </p>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} MetaCalc.in — Operated by METACALC · Free Online Metal Weight Calculator for India
        </p>
      </div>
    </div>
  );
}