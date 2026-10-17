import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Disclaimer, Privacy Policy & Terms of Use | MetaCalc.in',
  description: 'Legal disclaimer, privacy summary, and terms of use for MetaCalc.in — a free metal weight calculator and verified buyer–seller lead connector for the Indian steel industry.',
  alternates: {canonical: "https://www.metacalc.in/disclaimer"}
};

export default function Disclaimer() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex items-center gap-2 mb-6 text-xs">
        <Link href="/" className="text-orange-500 hover:underline">Home</Link>
        <span className="text-slate-600">›</span>
        <span className="text-slate-400">Disclaimer & Terms</span>
      </div>

      <h1 className="text-3xl font-extrabold text-slate-100 mb-6">Disclaimer, Privacy Policy & Terms of Use</h1>

      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 space-y-4 text-slate-300 leading-relaxed text-sm">
        <p><strong>Last Updated:</strong> October 2026</p>

        <p>
          MetaCalc.in is operated by <strong className="text-slate-100">METACALC</strong>, a proprietorship
          registered under the Government of India&apos;s Udyam (MSME) scheme (Udyam Registration No:
          UDYAM-BR-28-0058765), with its registered address at Gram Khurahuriya, Post Devkhaira, Rohtas,
          Bihar – 821115, India. In these terms, &quot;we&quot;, &quot;us&quot; and &quot;MetaCalc.in&quot;
          refer to METACALC.
        </p>

        {/* ── 1. Disclaimer ── */}
        <h2 className="text-xl font-bold text-slate-100 mt-6 mb-2">1. Disclaimer</h2>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">1.1 Calculators Are for Estimation Only</h3>
        <p>
          The calculators and data on <strong className="text-orange-500">MetaCalc.in</strong> are strictly for
          general estimation and educational purposes. Theoretical weight often differs from actual scale weight
          due to manufacturing tolerances, material variations and surface finishes.
        </p>
        <p className="mt-3">
          Steel mills operate with positive rolling tolerances per applicable Indian Standards — typically +5% to
          +10% for ERW pipes (IS 1239), up to +12.5% for seamless pipes (ASTM A106 / IS 3589), and +2.5% to +5%
          for plates and sheets (IS 2062). The actual product will almost always weigh slightly more than the
          theoretical value shown.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">1.2 No Professional Liability</h3>
        <p>
          The information here should <strong>not</strong> be the sole basis for critical structural engineering
          calculations, final cost estimation, purchasing decisions or safety-critical design. Always consult a
          certified structural engineer and the applicable BIS publications for critical applications.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">1.3 Limitation of Liability</h3>
        <p>
          MetaCalc.in, its owner and developers shall not be liable for any direct, indirect, incidental or
          consequential damages, losses or expenses arising from the use of, or inability to use, our calculators,
          data or platform. Use of this website is entirely at your own risk.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">1.4 Not a Steel Seller — We Are a Connector</h3>
        <p>
          MetaCalc.in does not manufacture, sell, supply, distribute or deal in any metals, steel products, pipes,
          plates, bars or raw materials. Where we connect buyers with sellers, we act only as a connector. The
          commercial transaction — price, payment, quality, quantity and delivery — is agreed and carried out
          directly between the buyer and the seller. MetaCalc.in is not a party to that transaction and is not
          responsible for it.
        </p>

        {/* ── 2. Privacy (summary) ── */}
        <h2 className="text-xl font-bold text-slate-100 mt-10 mb-2">2. Privacy (Summary)</h2>
        <p>
          This is a short summary. Our full{' '}
          <Link href="/privacy-policy" className="text-orange-500 hover:underline">Privacy Policy</Link> governs.
        </p>
        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">2.1 What We Collect</h3>
        <p>
          Our <strong>calculators</strong> need no login and run locally in your browser — those inputs are not
          stored. Our <strong>buyer and seller features do collect personal data</strong>: buyer name, phone,
          location and requirement; seller account, business and wallet activity; and payment details including
          UPI reference (UTR) and payer UPI ID. We also keep a record of each buyer verification.
        </p>
        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">2.2 How We Share It</h3>
        <p>
          A buyer&apos;s details go only to the verified sellers we match them to (maximum three per requirement).
          We use WhatsApp (Meta) for payment confirmation, verification and support, plus hosting and UPI payment
          providers to operate. We never sell or trade your data for marketing.
        </p>
        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">2.3 Cookies &amp; Analytics</h3>
        <p>
          We may use Google Analytics and Google AdSense, which use cookies. You can control cookies in your
          browser; the calculators will still work. See the full{' '}
          <Link href="/privacy-policy" className="text-orange-500 hover:underline">Privacy Policy</Link> for opt-out links.
        </p>

        {/* ── 3. Terms of Use ── */}
        <h2 className="text-xl font-bold text-slate-100 mt-10 mb-2">3. Terms of Use</h2>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">3.1 Acceptance</h3>
        <p>
          By accessing or using MetaCalc.in, you agree to these terms. If you do not agree, do not use the website.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">3.2 Permitted Use</h3>
        <p>
          You may use MetaCalc.in for personal, educational and commercial estimation. You may share links to our
          pages. You may not scrape, copy or reproduce our content, calculators or data tables for other websites
          or apps without prior written permission.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">3.3 Buyers</h3>
        <p>
          Posting a requirement is free for buyers. We verify your requirement (by phone or WhatsApp) and share
          your details only with up to three verified sellers. You deal, negotiate and pay the seller directly; we
          are not involved in that transaction.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">3.4 Sellers &amp; Lead Unlocks</h3>
        <p>
          Sellers register free and receive a set number of free lead unlocks. After that, each lead shows its
          exact unlock price before you pay, which you pay via UPI and confirm on WhatsApp; our team then verifies
          and unlocks it. The unlock fee pays for <strong className="text-slate-200">access to a verified, reachable
          buyer at the time of unlock — not for a guaranteed sale</strong>. We take no commission on your sales and
          do not guarantee conversions.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">3.5 Refunds</h3>
        <p>
          Unlock fees are non-refundable once a lead is unlocked while open, except in the limited cases set out in
          our <Link href="/refund-policy" className="text-orange-500 hover:underline">Return &amp; Refund Policy</Link>
          {' '}(for example, a lead that was already closed when you paid, or invalid/uncontactable buyer details
          raised within the stated review window). Approved refunds are issued as wallet credit by default, or to
          your original payment method where a credit is not suitable. The Refund Policy governs in full.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">3.6 Intellectual Property</h3>
        <p>
          All content on MetaCalc.in — text, calculators, code, design, weight charts and data tables — is the
          intellectual property of METACALC unless otherwise stated. Standard industry formulas (such as D²/162,
          π/4 × D² × L × ρ) are not claimed as proprietary.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">3.7 External Links</h3>
        <p>
          MetaCalc.in may link to external websites for reference. We are not responsible for their content,
          privacy practices or accuracy, and linking does not imply endorsement.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">3.8 Modifications</h3>
        <p>
          We may update these terms, the privacy policy and the disclaimer at any time. Changes take effect when
          published on this page. Continued use after changes constitutes acceptance.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">3.9 Governing Law</h3>
        <p>
          These terms are governed by the laws of India. Any disputes are subject to the exclusive jurisdiction of
          the courts at Rohtas, Bihar, India.
        </p>

        {/* ── 4. Contact ── */}
        <h2 className="text-xl font-bold text-slate-100 mt-10 mb-2">4. Contact Us</h2>
        <p>
          Questions about this disclaimer, privacy summary or terms? Email{' '}
          <a href="mailto:support@metacalc.in" className="text-orange-500 font-mono font-bold hover:underline">support@metacalc.in</a>.
        </p>
        <div className="bg-gray-900 border border-slate-700 rounded-lg p-4 mt-3 text-center max-w-sm mx-auto">
          <p className="text-slate-100 font-bold">METACALC</p>
          <p className="text-slate-500 text-[11px] mb-2">Proprietorship · Udyam Reg. No: UDYAM-BR-28-0058765</p>
          <p className="text-slate-400 text-[12px]">Gram Khurahuriya, Post Devkhaira,<br />Rohtas, Bihar – 821115, India</p>
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} MetaCalc.in — Operated by METACALC (Udyam: UDYAM-BR-28-0058765)
        </p>
      </div>
    </div>
  );
}