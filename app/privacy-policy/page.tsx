import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | MetalCalc.in',
  description: 'Privacy Policy for MetalCalc.in — learn how we handle your data, cookies, analytics, and third-party advertising on our free metal weight calculator.',
  alternates: {canonical: `https://metacalc.in/privacy-policy`}
};

export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex items-center gap-2 mb-6 text-xs">
        <Link href="/" className="text-orange-500 hover:underline">Home</Link>
        <span className="text-slate-600">›</span>
        <span className="text-slate-400">Privacy Policy</span>
      </div>
      
      <h1 className="text-3xl font-extrabold text-slate-100 mb-6">Privacy Policy</h1>
      
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 space-y-4 text-slate-300 leading-relaxed text-sm">
        <p><strong>Last Updated:</strong> September 2026</p>
        
        <p>
          At <strong className="text-orange-500">MetalCalc.in</strong>, accessible from{' '}
          <a href="https://metacalc.in" className="text-orange-500 hover:underline">https://metacalc.in</a>, 
          one of our main priorities is the privacy of our visitors. This Privacy Policy document explains 
          what information is collected when you use MetalCalc.in and how that information is used.
        </p>
        <p>
          If you have additional questions or require more information about our Privacy Policy, please 
          contact us at{' '}
          <a href="mailto:supportmetacalc@gmail.com" className="text-orange-500 font-mono hover:underline">
            supportmetacalc@gmail.com
          </a>.
        </p>

        {/* ── 1. Information We Collect ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">1. Information We Collect</h2>
        <p>
          MetalCalc.in is a free online calculator tool that does not require user registration, login, or 
          any form of account creation. We do <strong>not</strong> collect any personally identifiable 
          information (PII) such as your name, email address, phone number, postal address, or payment details.
        </p>
        <p className="mt-3">
          All weight calculations are performed locally in your browser. No calculation inputs (dimensions, 
          material selections, quantities) are transmitted to or stored on our servers. Your calculation data 
          stays entirely on your device.
        </p>

        {/* ── 2. Log Files ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">2. Log Files</h2>
        <p>
          MetalCalc.in follows a standard procedure of using log files. These files log visitors when they 
          visit the website. The information collected by log files may include internet protocol (IP) addresses, 
          browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and the 
          number of clicks. This information is <strong>not</strong> linked to any personally identifiable 
          information. The purpose of this data is for analyzing trends, administering the site, tracking 
          user movement on the website, and gathering broad demographic information.
        </p>

        {/* ── 3. Cookies ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">3. Cookies and Web Beacons</h2>
        <p>
          Like most websites, MetalCalc.in uses cookies. Cookies are small text files stored on your device 
          by your web browser. They are used to store information including visitors&apos; preferences and the 
          pages on the website that the visitor accessed or visited.
        </p>
        <p className="mt-3">
          MetalCalc.in may use cookies for the following purposes:
        </p>
        <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
          <li><strong className="text-slate-300">Analytics cookies:</strong> To understand how visitors interact with our website (pages visited, time spent, bounce rate) so we can improve the user experience.</li>
          <li><strong className="text-slate-300">Advertising cookies:</strong> To serve relevant advertisements through Google AdSense and to limit the number of times you see a particular ad.</li>
          <li><strong className="text-slate-300">Preference cookies:</strong> To remember your settings or preferences (such as selected material or unit) for a better experience on return visits.</li>
        </ul>
        <p className="mt-3">
          You can choose to disable cookies through your browser settings. Please note that disabling cookies 
          will <strong>not</strong> affect the functionality of our calculators — all calculations will continue 
          to work normally.
        </p>

        {/* ── 4. Google Analytics ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">4. Google Analytics</h2>
        <p>
          MetalCalc.in may use Google Analytics, a web analytics service provided by Google LLC, to collect 
          anonymized data about website traffic and usage patterns. Google Analytics uses cookies to collect 
          information such as how often users visit the site, what pages they visit, and what other sites they 
          visited prior to coming to MetalCalc.in.
        </p>
        <p className="mt-3">
          We use the information from Google Analytics only to improve our website. Google Analytics collects 
          only the IP address assigned to you on the date you visit MetalCalc.in, rather than your name or 
          other identifying information. We do not combine the information collected through Google Analytics 
          with any personally identifiable information.
        </p>
        <p className="mt-3">
          You can opt out of Google Analytics by installing the{' '}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">
            Google Analytics Opt-out Browser Add-on
          </a>.
        </p>

        {/* ── 5. Google AdSense ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">5. Third-Party Advertising (Google AdSense)</h2>
        <p>
          MetalCalc.in may display advertisements served by Google AdSense, a third-party advertising service 
          provided by Google LLC. Google AdSense uses cookies (including the DART cookie) to serve ads based on 
          your prior visits to MetalCalc.in and other websites on the internet.
        </p>
        <p className="mt-3">
          Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your 
          visit to MetalCalc.in and/or other sites on the Internet. These third-party ad servers or ad networks 
          use technology to display advertisements and links that appear on MetalCalc.in, which are sent directly 
          to your browser. They automatically receive your IP address when this occurs.
        </p>
        <p className="mt-3">
          You may opt out of personalized advertising by visiting{' '}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">
            Google Ads Settings
          </a>. You can also opt out of third-party vendor cookies by visiting the{' '}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">
            Digital Advertising Alliance opt-out page
          </a>.
        </p>
        <p className="mt-3">
          For more information about how Google uses data when you use our site, visit{' '}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">
            Google&apos;s Privacy & Terms — How Google uses information from sites that use our services
          </a>.
        </p>

        {/* ── 6. Third-Party Links ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">6. Third-Party Links</h2>
        <p>
          MetalCalc.in may contain links to external websites for reference purposes (such as BIS standards, 
          manufacturer websites, or educational resources). We are not responsible for the privacy practices 
          or the content of these external websites. We encourage you to review the privacy policy of every 
          website you visit.
        </p>

        {/* ── 7. Data Security ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">7. Data Security</h2>
        <p>
          MetalCalc.in is served over HTTPS (SSL/TLS encryption) to ensure secure communication between your 
          browser and our servers. Since we do not collect, store, or process any personal data, the risk of 
          data breach is minimal. We take reasonable precautions to protect the integrity and security of our 
          website.
        </p>

        {/* ── 8. Children's Privacy ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">8. Children&apos;s Privacy</h2>
        <p>
          MetalCalc.in is a general-purpose engineering calculator tool and is not directed at children under 
          the age of 13. We do not knowingly collect any personal information from children under 13. If you 
          believe that a child has provided us with personal information, please contact us immediately and we 
          will take steps to remove such information.
        </p>

        {/* ── 9. Your Rights ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">9. Your Rights</h2>
        <p>
          Since MetalCalc.in does not collect personally identifiable information, there is no personal data 
          to access, modify, or delete. However, if you have any concerns about your privacy while using our 
          website, you may:
        </p>
        <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
          <li>Disable cookies through your browser settings</li>
          <li>Use the Google Analytics Opt-out Add-on to prevent analytics tracking</li>
          <li>Opt out of personalized ads through Google Ads Settings</li>
          <li>Contact us at supportmetacalc@gmail.com with any privacy-related questions</li>
        </ul>

        {/* ── 10. Changes ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">10. Changes to This Privacy Policy</h2>
        <p>
          We may update this Privacy Policy from time to time to reflect changes in our practices or for 
          legal, operational, or regulatory reasons. Any changes will be posted on this page with an updated 
          &quot;Last Updated&quot; date. We encourage you to review this Privacy Policy periodically. Your continued 
          use of MetalCalc.in after any changes constitutes acceptance of the updated policy.
        </p>

        {/* ── 11. Consent ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">11. Consent</h2>
        <p>
          By using MetalCalc.in, you hereby consent to this Privacy Policy and agree to its terms. If you do 
          not agree with this policy, please discontinue use of our website.
        </p>

        {/* ── 12. Contact ── */}
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">12. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, you can contact us at:
        </p>
        <div className="bg-gray-900 border border-slate-700 rounded-lg p-4 mt-3 text-center max-w-sm mx-auto">
          <p className="text-slate-400 mb-1">Email:</p>
          <a href="mailto:supportmetacalc@gmail.com" className="text-orange-500 font-mono font-bold hover:underline">
            supportmetacalc@gmail.com
          </a>
          <p className="text-slate-500 text-xs mt-2">Website: metacalc.in</p>
        </div>
        
        <p className="mt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} MetalCalc.in — Free Online Metal Weight Calculator
        </p>
      </div>
    </div>
  );
}