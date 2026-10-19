import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | MetaCalc.in',
  description: 'Privacy Policy for MetaCalc.in — how we handle your data across our free calculators, buyer enquiries, seller accounts, payments and WhatsApp verification.',
  alternates: {canonical: `https://www.metacalc.in/privacy-policy`}
};

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex items-center gap-2 mb-6 text-xs">
        <Link href="/" className="text-orange-500 hover:underline">Home</Link>
        <span className="text-slate-400">›</span>
        <span className="text-slate-400">Privacy Policy</span>
      </div>

      <h1 className="text-3xl font-extrabold text-slate-100 mb-6">Privacy Policy</h1>

      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 space-y-4 text-slate-300 leading-relaxed text-sm">
        <p><strong>Last Updated:</strong> October 2026</p>

        <p>
          At <strong className="text-orange-500">MetaCalc.in</strong>, accessible from{' '}
          <a href="https://www.metacalc.in" className="text-orange-500 hover:underline">https://www.metacalc.in</a>,
          the privacy of our users is important to us. This Privacy Policy explains what information we collect,
          how we use it, who we share it with, and the choices you have. MetaCalc.in is operated by{' '}
          <strong className="text-slate-100">METACALC</strong>, a proprietorship registered under the Government
          of India&apos;s Udyam (MSME) scheme (Udyam Registration No: UDYAM-BR-28-0058765), based in Rohtas,
          Bihar, India. In this policy, &quot;we&quot;, &quot;us&quot; and &quot;MetaCalc.in&quot; refer to METACALC.
        </p>
        <p>
          Questions? Email us at{' '}
          <a href="mailto:support@metacalc.in" className="text-orange-500 font-mono hover:underline">support@metacalc.in</a>.
        </p>

        {/* ── 1 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">1. Our Three Services — and How Each Handles Data</h2>
        <p>MetaCalc.in offers three things, and they handle your data differently:</p>
        <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
          <li>
            <strong className="text-slate-300">Free calculators &amp; charts:</strong> No login required. All
            weight calculations run locally in your browser. The dimensions, materials and quantities you enter
            are <strong>not</strong> sent to or stored on our servers.
          </li>
          <li>
            <strong className="text-slate-300">Buyer requirements:</strong> When you post a requirement, you give
            us your contact and requirement details so we can verify them and connect you with sellers. This
            information is collected and stored.
          </li>
          <li>
            <strong className="text-slate-300">Seller accounts:</strong> When you register as a seller, we collect
            and store your account, business, lead-activity and payment details so we can run the platform.
          </li>
        </ul>

        {/* ── 2 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">2. Information You Provide to Us</h2>
        <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
          <li><strong className="text-slate-300">Buyers:</strong> your name, phone number, delivery location/pincode, and your material requirement (product, grade, quantity).</li>
          <li><strong className="text-slate-300">Sellers:</strong> your name, phone number, business details and address, plus platform activity such as the leads assigned to and unlocked by you, and your wallet/credit balance.</li>
          <li><strong className="text-slate-300">Payment details:</strong> for lead unlocks and recharges we store the transaction amount, your UPI reference/UTR and the payer&apos;s UPI ID (VPA) for verification and records. We do <strong>not</strong> store card numbers, UPI PINs or bank login credentials.</li>
          <li><strong className="text-slate-300">Verification records:</strong> when we confirm a buyer&apos;s requirement (by phone or via WhatsApp), we keep a record of what was confirmed and when. This record is what we check if a seller raises a lead dispute.</li>
        </ul>

        {/* ── 3 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">3. How We Use Your Information</h2>
        <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
          <li>To verify a buyer&apos;s requirement and connect them with up to three (3) verified sellers.</li>
          <li>To run seller accounts — lead assignment, unlocks, wallet balance, recharges and payment verification.</li>
          <li>To review refund/credit requests against our verification records, as set out in our{' '}
            <Link href="/refund-policy" className="text-orange-500 hover:underline">Return &amp; Refund Policy</Link>.</li>
          <li>To respond to your questions and provide support, including over WhatsApp.</li>
          <li>To detect and prevent fraud, duplicate payments and misuse.</li>
        </ul>

        {/* ── 4 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">4. How We Share Your Information</h2>
        <p>
          <strong className="text-slate-300">A buyer&apos;s details are shared only with the verified sellers we
          match them to</strong> — a maximum of three per requirement — so those sellers can make an offer. The
          commercial deal (price, payment, quality, delivery) is agreed directly between buyer and seller;
          MetaCalc.in is only a connector and is not a party to that transaction.
        </p>
        <p className="mt-3">
          We also use a small number of service providers to operate, and your data passes through them only for
          that purpose: <strong className="text-slate-300">WhatsApp (Meta)</strong> for payment confirmation,
          buyer verification and support messages; our hosting and database providers; and payment/UPI rails for
          processing your payment. We do <strong>not</strong> sell, rent or trade your personal information to any
          third party for marketing. We may disclose information where required by law or to protect our rights
          and the safety of users.
        </p>

        {/* ── 5 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">5. Data Retention</h2>
        <p>
          We keep buyer enquiries, seller account records, verification records and payment/transaction logs for
          as long as needed to provide the service, resolve disputes and meet our legal and accounting
          obligations. You can ask us to delete your personal data (see &quot;Your Rights&quot;); we will do so
          unless we are required to keep it for legal or record-keeping reasons.
        </p>

        {/* ── 6 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">6. Log Files</h2>
        <p>
          MetaCalc.in uses standard server log files. These may record IP address, browser type, ISP, date/time
          stamp, referring/exit pages and number of clicks. This information is not linked to any personally
          identifiable information and is used for analysing trends and administering the site.
        </p>

        {/* ── 7 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">7. Cookies and Web Beacons</h2>
        <p>Like most websites, MetaCalc.in uses cookies for the following purposes:</p>
        <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
          <li><strong className="text-slate-300">Analytics cookies:</strong> to understand how visitors use the site so we can improve it.</li>
          <li><strong className="text-slate-300">Advertising cookies:</strong> to serve relevant ads through Google AdSense and limit repeat ads.</li>
          <li><strong className="text-slate-300">Session cookies:</strong> to keep sellers signed in during a session and remember your preferences.</li>
        </ul>
        <p className="mt-3">
          You can disable cookies in your browser settings. The calculators will still work, but some seller
          account features may not work correctly without session cookies.
        </p>

        {/* ── 8 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">8. Google Analytics</h2>
        <p>
          MetaCalc.in may use Google Analytics (Google LLC) to collect anonymized traffic and usage data via
          cookies. It collects only the IP address assigned to you on the day you visit, not your name. You can
          opt out with the{' '}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">
            Google Analytics Opt-out Browser Add-on
          </a>.
        </p>

        {/* ── 9 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">9. Third-Party Advertising (Google AdSense)</h2>
        <p>
          MetaCalc.in may display ads served by Google AdSense (Google LLC). AdSense uses cookies (including the
          DART cookie) to serve ads based on your prior visits to this and other sites. You may opt out of
          personalized advertising at{' '}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">Google Ads Settings</a>
          {' '}or the{' '}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">DAA opt-out page</a>.
          For more, see{' '}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">Google&apos;s Privacy &amp; Terms</a>.
        </p>

        {/* ── 10 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">10. Third-Party Links</h2>
        <p>
          MetaCalc.in may link to external websites for reference. We are not responsible for their content or
          privacy practices; please review the privacy policy of every website you visit.
        </p>

        {/* ── 11 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">11. Data Security</h2>
        <p>
          MetaCalc.in is served over HTTPS (SSL/TLS). We take reasonable technical and organisational precautions
          to protect the personal data you provide. However, no method of transmission or storage over the
          internet is 100% secure, and we cannot guarantee absolute security.
        </p>

        {/* ── 12 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">12. Children&apos;s Privacy</h2>
        <p>
          MetaCalc.in is not directed at children under 13, and we do not knowingly collect their personal
          information. If you believe a child has provided us data, contact us and we will remove it.
        </p>

        {/* ── 13 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">13. Your Rights</h2>
        <p>You can access, correct or request deletion of the personal information you provided. To do so, you may:</p>
        <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
          <li>Email support@metacalc.in to request access, correction or deletion of your data</li>
          <li>Disable cookies through your browser settings</li>
          <li>Use the Google Analytics Opt-out Add-on</li>
          <li>Opt out of personalized ads via Google Ads Settings</li>
        </ul>

        {/* ── 14 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">14. Changes to This Privacy Policy</h2>
        <p>
          We may update this policy from time to time. Changes are posted here with a new &quot;Last Updated&quot;
          date. Continued use of MetaCalc.in after changes means you accept the updated policy.
        </p>

        {/* ── 15 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">15. Consent</h2>
        <p>
          By using MetaCalc.in, you consent to this Privacy Policy. If you do not agree, please discontinue use
          of the website.
        </p>

        {/* ── 16 ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">16. Contact Us</h2>
        <div className="bg-gray-900 border border-slate-700 rounded-lg p-4 mt-3 text-center max-w-sm mx-auto">
          <p className="text-slate-100 font-bold">METACALC</p>
          <p className="text-slate-400 text-[11px] mb-2">Proprietorship · Udyam Reg. No: UDYAM-BR-28-0058765</p>
          <p className="text-slate-400 text-[12px] mb-2">Gram Khurahuriya, Post Devkhaira,<br />Rohtas, Bihar – 821115, India</p>
          <a href="mailto:support@metacalc.in" className="text-orange-500 font-mono font-bold hover:underline">support@metacalc.in</a>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} MetaCalc.in — Operated by METACALC (Udyam: UDYAM-BR-28-0058765)
        </p>
      </div>
    </div>
  );
}