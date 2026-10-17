"use client";

import Link from "next/link";
import { useEnquiry } from "@/components/Enquirycontext"; // path adjust

const HOW_IT_WORKS = [
  { step: 1, title: "Tell us what you need", desc: "Share your requirement — material, grade, quantity and delivery location. It takes a minute and is completely free." },
{ step: 2, title: "We verify and call you", desc: "Our team reviews your requirement and calls you — usually within 2 hours during our working hours (10 AM – 7 PM, all days) — to confirm the details." },
  { step: 3, title: "Get connected to sellers", desc: "We pass your requirement to up to 3 genuine, verified sellers. They reach out with offers, and you choose the deal that suits you best." },
];

const WHAT_WE_DO = [
  { title: "We're a connector, not a seller", desc: "We do not sell, supply or deal in any steel or metal. We simply connect genuine buyers with trusted sellers." },
  { title: "The deal is between you and the seller", desc: "Price, payment, quality and delivery are agreed directly between you and the seller. We are not a party to that transaction and take no responsibility for it." },
  { title: "Why only 3 sellers?", desc: "We assign a maximum of 3 sellers per requirement — so you get competing offers to choose from while it stays fair for sellers. You get sincere pricing, not a dozen spam calls." },
];

const FAQS = [
  { q: "Do you charge buyers anything?", a: "No. Posting a requirement and getting connected to sellers is completely free for buyers, at every stage." },
  { q: "Do you sell steel or metal yourself?", a: "No. We are only a connector. We connect genuine buyers with trusted, verified sellers." },
  { q: "How many sellers will contact me?", a: "A maximum of 3 verified sellers per requirement, so you get competing offers while it stays fair for sellers." },
{ q: "How soon will I hear from you?", a: "We call between 10 AM and 7 PM, any day. If you post during these hours we usually call within 2 hours to confirm; if you post later in the evening or at night, you'll get a call the next morning." },
  { q: "How long does it take to find a seller?", a: "In these early days, sourcing the right seller for your exact requirement can take up to 48 hours. We prioritise the right match over a quick random one." },
  { q: "Can I fill the form just to check the price?", a: "Please don't. The form is for genuine buying requirements only. For current rates, use our calculators and reference charts." },
  { q: "Who sees my contact details?", a: "Only the verified sellers we match you to (maximum 3). We never sell your data or share it with anyone else." },
  { q: "Which products and locations do you cover?", a: "We cover the full range — plates & sheets, beams, channels, angles, bars, TMT, pipes & tubes, hollow sections, fasteners and non-ferrous metals (aluminium, copper, brass). Delivery is available across India; your matched sellers confirm serviceability for your exact pincode." },
];

export default function PostRequirementPage() {
  const { openEnquiry } = useEnquiry();

  return (
    <div className="max-w-4xl mx-auto py-8">
      {/* breadcrumb */}
      <div className="flex items-center gap-2 mb-6 text-xs">
        <Link href="/" className="text-orange-500 hover:underline">Home</Link>
        <span className="text-slate-600">›</span>
        <span className="text-slate-400">Post a Requirement</span>
      </div>

      {/* hero */}
      <h1 className="text-3xl font-extrabold text-slate-100 mb-3">Post Your Requirement, Get Seller Quotes</h1>
      <p className="text-slate-400 mb-5 max-w-2xl leading-relaxed text-sm">
        Tell us what you need to buy and we'll connect you with up to 3 genuine, verified sellers.
        Free for buyers — you only pay the seller for the material you choose.
      </p>
      <button
        onClick={() => openEnquiry()}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-bold shadow-[0_8px_24px_-8px_rgba(249,115,22,0.6)] hover:scale-[0.98] transition"
        style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}
      >
        📦 Post Your Requirement
      </button>
      {/* coverage strip */}
<div className="flex flex-wrap items-center gap-2 mt-4 text-[12px] text-slate-400">
  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111827] border border-slate-800">
    📍 <strong className="text-slate-300">Pan-India</strong> delivery
  </span>
  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111827] border border-slate-800">
    🏗️ Plates, Beams, Channels, Angles, Bars, TMT, Pipes, Hollow Sections, Fasteners & Non-Ferrous
  </span>
</div>

      {/* how it works */}
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 mt-8">
        <h2 className="text-lg font-bold text-slate-100 mb-4">How It Works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {HOW_IT_WORKS.map((s) => (
            <div key={s.step} className="bg-gray-900 border border-slate-700 rounded-lg p-4">
              <div className="w-7 h-7 rounded-full bg-orange-500/15 text-orange-400 font-bold text-sm flex items-center justify-center mb-2">{s.step}</div>
              <h3 className="text-slate-100 font-bold text-[13px] mb-1">{s.title}</h3>
              <p className="text-slate-400 text-[12px] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* what we do / don't */}
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 mt-6">
        <h2 className="text-lg font-bold text-slate-100 mb-4">What We Do — and What We Don't</h2>
        <div className="space-y-3">
          {WHAT_WE_DO.map((w, i) => (
            <div key={i} className="bg-gray-900 border border-slate-700 rounded-lg p-4">
              <h3 className="text-slate-100 font-bold text-[13px] mb-1">{w.title}</h3>
              <p className="text-slate-400 text-[12px] leading-relaxed">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* what to expect */}
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 mt-6">
        <h2 className="text-lg font-bold text-slate-100 mb-3">What to Expect</h2>
        <ul className="space-y-2 text-slate-400 text-[13px]">
          <li className="flex gap-2"><span className="text-orange-400">•</span>A confirmation call within about 2 business hours.</li>
          <li className="flex gap-2"><span className="text-orange-400">•</span>Updates at every stage, so you're never left guessing.</li>
          <li className="flex gap-2"><span className="text-orange-400">•</span><span><strong className="text-slate-300">Sourcing time:</strong> in these early days, finding the right seller can take up to 48 hours. We'd rather match you with the right seller than a random one — thank you for your patience.</span></li>
        </ul>
      </div>

      {/* before you submit */}
      <div className="bg-[#111827] border border-amber-500/20 rounded-xl p-6 mt-6">
        <h2 className="text-lg font-bold text-slate-100 mb-3">Before You Submit</h2>
        <ul className="space-y-2 text-slate-400 text-[13px]">
          <li className="flex gap-2"><span className="text-amber-400">•</span><span><strong className="text-slate-300">Submit only if you have a genuine requirement</strong> — this is for buyers ready or seriously planning to purchase.</span></li>
          <li className="flex gap-2"><span className="text-amber-400">•</span><span><strong className="text-slate-300">Not for price-checking.</strong> For current rates, use our calculators and charts instead.</span></li>
          <li className="flex gap-2"><span className="text-amber-400">•</span><span><strong className="text-slate-300">Free for buyers.</strong> You pay us nothing.</span></li>
        </ul>
      </div>

      {/* faqs */}
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 mt-6">
        <h2 className="text-lg font-bold text-slate-100 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <div key={i} className="bg-gray-900 border border-slate-700 rounded-lg p-4">
              <h3 className="text-slate-100 font-bold text-[13px] mb-1.5">{f.q}</h3>
              <p className="text-slate-400 text-[12px] leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* privacy + cta */}
      <div className="bg-gray-900 border border-slate-700 rounded-lg p-5 mt-6 text-center">
        <p className="text-slate-400 text-[12px] mb-3">
          🔒 Your details are shared only with the verified sellers we match you to. We never sell your data.
        </p>
        <button
          onClick={() => openEnquiry()}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-bold hover:scale-[0.98] transition"
          style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}
        >
          📦 Post Your Requirement
        </button>
        <p className="text-slate-600 text-[11px] mt-3">
          Are you a seller? <Link href="/sell" className="text-orange-500 hover:underline">Join here →</Link>
        </p>
      </div>
    </div>
  );
}