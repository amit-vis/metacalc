import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact Us | MetaCalc.in',
  description: 'Get in touch with the MetaCalc.in team for feedback, suggestions, bug reports, buyer/seller queries, or advertising inquiries. We usually respond within 24-48 hours.',
  alternates: {canonical: "https://www.metacalc.in/contact"}
};

export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex items-center gap-2 mb-6 text-xs">
        <Link href="/" className="text-orange-500 hover:underline">Home</Link>
        <span className="text-slate-600">›</span>
        <span className="text-slate-400">Contact Us</span>
      </div>
      
      <h1 className="text-3xl font-extrabold text-slate-100 mb-6">Contact Us</h1>
      
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 text-slate-300 text-sm">
        <p className="mb-6">
          Have a question, a feature request, or found a bug? We would love to hear from you! 
          MetaCalc.in is built and maintained by a small team passionate about making 
          steel weight calculations fast, accurate, and accessible to everyone in the Indian steel industry.
        </p>

        {/* ── Email Card ── */}
        <div className="bg-gray-900 border border-slate-700 rounded-lg p-5 text-center max-w-sm mx-auto">
          <span className="text-3xl block mb-2">✉️</span>
          <h2 className="text-lg font-bold text-slate-100 mb-1">Email Us</h2>
          <p className="text-slate-400 mb-4">We usually respond within 24–48 hours.</p>
          <a href="mailto:support@metacalc.in" className="text-orange-500 font-mono font-bold hover:underline text-lg">
            support@metacalc.in
          </a>
        </div>

        {/* ── Registered Business / Office ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-10 mb-4">Registered Business</h2>
        <div className="bg-gray-900 border border-slate-700 rounded-lg p-5 max-w-sm mx-auto text-center">
          <p className="text-slate-100 font-bold text-base">METACALC</p>
          <p className="text-slate-500 text-[12px] mb-3">Proprietorship · Micro Enterprise (Udyam Registered)</p>
          <p className="text-slate-400 text-[13px] leading-relaxed">
            Gram Khurahuriya, Post Devkhaira,<br />
            Rohtas, Bihar – 821115, India
          </p>
          <p className="text-slate-500 text-[12px] mt-3">
            Udyam Reg. No:{' '}
            <span className="text-slate-300 font-mono">UDYAM-BR-28-0058765</span>
          </p>
        </div>

        {/* ── What You Can Contact Us About ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-10 mb-4">What Can You Contact Us About?</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {[
            {
              icon: "🐛",
              title: "Bug Reports",
              desc: "Found a calculation error or something not working? Let us know the page, the inputs you used, and the expected result — we will fix it as quickly as possible."
            },
            {
              icon: "💡",
              title: "Feature Requests",
              desc: "Want a new calculator (hex bar, I-beam custom, wire weight) or a new material added? Tell us what you need and we will prioritize it."
            },
            {
              icon: "🤝",
              title: "Buyer & Seller Queries",
              desc: "Questions about posting a requirement, getting seller quotes, or using MetaCalc.in as a seller? Reach out and we will help you get set up."
            },
            {
              icon: "📢",
              title: "Advertising & Partnerships",
              desc: "If you are a steel manufacturer, dealer, or industry tool provider interested in advertising or partnering with MetaCalc.in, reach out with your requirements."
            },
            {
              icon: "📊",
              title: "Data Corrections",
              desc: "If you notice any incorrect weight data, IS standard values, or density figures, please share the correct reference so we can update our database."
            },
          ].map((item, i) => (
            <div key={i} className="bg-gray-900 border border-slate-700 rounded-lg p-4">
              <span className="text-xl">{item.icon}</span>
              <h3 className="text-slate-100 font-bold mt-2 mb-1">{item.title}</h3>
              <p className="text-slate-400 text-[13px] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* ── About MetaCalc.in ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-10 mb-4">About MetaCalc.in</h2>
        <p className="mb-4 leading-relaxed">
          MetaCalc.in is a free online metal weight calculator designed specifically for the Indian steel 
          and construction industry. Our tools cover MS pipe, plate, round bar, flat bar, TMT rebar, angle, 
          channel, I-beam, bolt, and more — with support for 14+ materials including Mild Steel, Stainless Steel 
          304/316, Aluminium, Copper, Brass, and GI.
        </p>
        <p className="mb-4 leading-relaxed">
          All calculations follow Indian Standards (IS 2062, IS 1786, IS 808, IS 1239, IS 4923) and use 
          industry-accepted formulas like D²/162 for round bars and π/4 × (OD² − ID²) × L × ρ for pipes. 
          Our weight charts and reference tables are sourced from published IS standards and verified against 
          manufacturer catalogs.
        </p>
        <p className="mb-4 leading-relaxed">
          Alongside the calculators, MetaCalc.in connects genuine buyers with verified sellers — we are a
          connector, not a steel seller. We are committed to keeping our calculators free, fast, and
          ad-supported — so you never have to pay for accurate weight calculations.
        </p>

        {/* ── FAQ-style Section ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-10 mb-4">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          {[
            {
              q: "Do you sell steel or metal products?",
              a: "No. MetaCalc.in does not sell, supply, or deal in any metals, pipes, plates, or raw materials. Our calculators are a free utility, and our buyer–seller feature only connects you with verified sellers. For purchasing steel, you deal directly with the seller."
            },
            {
              q: "Are your calculations accurate?",
              a: "Yes. All calculations use standard engineering formulas and IS-specified density values. The theoretical weight calculated here matches what you would calculate manually using the same formulas. Actual weighbridge weight may differ by 2–10% due to manufacturing tolerances."
            },
            {
              q: "Can I use MetaCalc.in for commercial estimation and billing?",
              a: "Our tool is designed for estimation and reference purposes. While the calculations are accurate, actual commercial billing should be based on weighbridge weight as per standard industry practice. We recommend using our tool for planning, material estimation, and quick cross-checks."
            },
            {
              q: "How often is the data updated?",
              a: "Our weight charts and IS standard data are reviewed periodically. If you notice any outdated or incorrect values, please email us with the correct reference — we will update it promptly."
            },
          ].map((item, i) => (
            <div key={i} className="bg-gray-900 border border-slate-700 rounded-lg p-4">
              <h3 className="text-slate-100 font-bold text-[14px] mb-2">{item.q}</h3>
              <p className="text-slate-400 text-[13px] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
        
        <p className="mt-8 text-center text-xs text-slate-500">
          * Our calculators are a free utility tool for weight estimation. We do not sell metals or raw materials.
        </p>
      </div>
    </div>
  );
}