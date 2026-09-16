import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Disclaimer, Privacy Policy & Terms of Use | MetaCalc.in',
  description: 'Legal disclaimer, privacy policy, cookie policy, and terms of use for MetaCalc.in — a free online metal weight calculator for the Indian steel industry.',
  alternates: {canonical: "https://metacalc.in/disclaimer"}
};

export default function Disclaimer() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex items-center gap-2 mb-6 text-xs">
        <Link href="/" className="text-orange-500 hover:underline">Home</Link>
        <span className="text-slate-600">›</span>
        <span className="text-slate-400">Disclaimer & Privacy Policy</span>
      </div>
      
      <h1 className="text-3xl font-extrabold text-slate-100 mb-6">Disclaimer, Privacy Policy & Terms of Use</h1>
      
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 space-y-4 text-slate-300 leading-relaxed text-sm">
        <p><strong>Last Updated:</strong> September 2026</p>
        
        {/* ── Section 1: Disclaimer ── */}
        <h2 className="text-xl font-bold text-slate-100 mt-6 mb-2">1. Disclaimer</h2>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">1.1 For Estimation Purposes Only</h3>
        <p>
          The calculators and data provided on <strong className="text-orange-500">MetaCalc.in</strong> are 
          strictly for general estimation and educational purposes. While we strive to ensure that the formulas 
          and density values used are as accurate as possible, theoretical weight often differs from actual scale 
          weight due to manufacturing tolerances, material variations, and surface finishes.
        </p>
        <p className="mt-3">
          Steel mills operate with positive rolling tolerances as per applicable Indian Standards — typically 
          +5% to +10% for ERW pipes (IS 1239), up to +12.5% for seamless pipes (ASTM A106 / IS 3589), and 
          +2.5% to +5% for plates and sheets (IS 2062). This means the actual product will almost always 
          weigh slightly more than the theoretical value shown by our calculators.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">1.2 No Professional Liability</h3>
        <p>
          The information on this website should <strong>not</strong> be used as the sole basis for critical 
          structural engineering calculations, final cost estimations, purchasing decisions, or safety-critical 
          designs. Always consult with a certified structural engineer or refer to official manufacturer 
          specifications and BIS (Bureau of Indian Standards) publications for critical applications.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">1.3 Limitation of Liability</h3>
        <p>
          MetaCalc.in, its developers, and owners shall not be held liable for any direct, indirect, incidental, 
          or consequential damages, losses, or expenses arising from the use of, or inability to use, our 
          calculators and data. Use of this website is entirely at your own risk.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">1.4 Not a Steel Seller</h3>
        <p>
          MetaCalc.in is a free online utility tool. We do not manufacture, sell, supply, distribute, or deal 
          in any metals, steel products, pipes, plates, bars, or raw materials. For purchasing steel or metal 
          products, please contact your local authorized dealer or distributor.
        </p>

        {/* ── Section 2: Privacy Policy ── */}
        <h2 className="text-xl font-bold text-slate-100 mt-10 mb-2">2. Privacy Policy</h2>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">2.1 Information We Collect</h3>
        <p>
          MetaCalc.in does not require user registration or login. We do not collect any personally identifiable 
          information (PII) such as your name, email address, phone number, or payment details. All calculations 
          are performed locally in your browser — no input data is sent to or stored on our servers.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">2.2 Analytics & Cookies</h3>
        <p>
          We may use third-party analytics services (such as Google Analytics) to understand how visitors use 
          our website. These services may collect anonymized data such as your IP address, browser type, device 
          type, pages visited, and time spent on the site. This data is used solely to improve the user 
          experience and is not shared with any third parties for marketing purposes.
        </p>
        <p className="mt-3">
          Cookies are small text files stored on your device by your browser. MetaCalc.in may use cookies for 
          analytics purposes and to serve relevant advertisements through Google AdSense. You can control or 
          disable cookies through your browser settings. Disabling cookies will not affect the functionality 
          of our calculators.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">2.3 Third-Party Advertising</h3>
        <p>
          MetaCalc.in may display advertisements served by Google AdSense or other third-party advertising 
          networks. These ad networks may use cookies and similar technologies to serve ads based on your prior 
          visits to this website or other websites. Google&apos;s use of advertising cookies enables it and its 
          partners to serve ads based on your visit to MetaCalc.in and/or other sites on the Internet.
        </p>
        <p className="mt-3">
          You may opt out of personalized advertising by visiting{' '}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">
            Google Ads Settings
          </a>. For more information about how Google uses data, visit{' '}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">
            Google&apos;s Privacy & Terms
          </a>.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">2.4 Data Security</h3>
        <p>
          Since we do not collect personal data, there is minimal risk of data breach. Our website is served 
          over HTTPS to ensure secure communication between your browser and our servers. We do not store any 
          calculation inputs, results, or user preferences on our servers.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">2.5 Children&apos;s Privacy</h3>
        <p>
          MetaCalc.in is a general-purpose engineering tool and is not directed at children under the age of 13. 
          We do not knowingly collect any personal information from children.
        </p>

        {/* ── Section 3: Terms of Use ── */}
        <h2 className="text-xl font-bold text-slate-100 mt-10 mb-2">3. Terms of Use</h2>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">3.1 Acceptance of Terms</h3>
        <p>
          By accessing and using MetaCalc.in, you agree to be bound by these terms and conditions. If you do 
          not agree with any part of these terms, you should not use this website.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">3.2 Permitted Use</h3>
        <p>
          You may use MetaCalc.in for personal, educational, and commercial estimation purposes. You may share 
          links to our pages. You may not scrape, copy, or reproduce our content, calculators, or data tables 
          for use on other websites or applications without prior written permission.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">3.3 Intellectual Property</h3>
        <p>
          All content on MetaCalc.in — including text, calculators, code, design, weight charts, and data 
          tables — is the intellectual property of MetaCalc.in unless otherwise stated. The underlying 
          engineering formulas (such as D²/162, π/4 × D² × L × ρ) are standard industry formulas and are not 
          claimed as proprietary.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">3.4 External Links</h3>
        <p>
          MetaCalc.in may contain links to external websites for reference purposes. We are not responsible 
          for the content, privacy practices, or accuracy of any external websites. Inclusion of any link does 
          not imply endorsement.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">3.5 Modifications</h3>
        <p>
          We reserve the right to update or modify these terms, our privacy policy, and the disclaimer at any 
          time without prior notice. Changes take effect immediately upon being published on this page. Your 
          continued use of MetaCalc.in after any changes constitutes acceptance of the updated terms.
        </p>

        <h3 className="text-base font-bold text-slate-100 mt-4 mb-2">3.6 Governing Law</h3>
        <p>
          These terms shall be governed by and construed in accordance with the laws of India. Any disputes 
          arising from the use of MetaCalc.in shall be subject to the exclusive jurisdiction of the courts 
          in India.
        </p>

        {/* ── Contact ── */}
        <h2 className="text-xl font-bold text-slate-100 mt-10 mb-2">4. Contact Us</h2>
        <p>
          If you have any questions or concerns about this disclaimer, privacy policy, or terms of use, 
          please contact us at{' '}
          <a href="mailto:supportmetacalc@gmail.com" className="text-orange-500 font-mono font-bold hover:underline">
            supportmetacalc@gmail.com
          </a>.
        </p>
        
        <p className="mt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} MetaCalc.in — Free Online Metal Weight Calculator
        </p>
      </div>
    </div>
  );
}