import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | MetalCalc.in',
  description: 'Privacy Policy document for MetalCalc.in.',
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
        <p>
          At <strong>MetalCalc.in</strong>, accessible from https://metalcalc.in, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by MetalCalc.in and how we use it.
        </p>

        <h2 className="text-lg font-bold text-slate-100 mt-4 mb-2">Log Files</h2>
        <p>
          MetalCalc.in follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable.
        </p>

        <h2 className="text-lg font-bold text-slate-100 mt-4 mb-2">Cookies and Web Beacons</h2>
        <p>
          Like any other website, MetalCalc.in uses "cookies". These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information.
        </p>

        <h2 className="text-lg font-bold text-slate-100 mt-4 mb-2">Google DoubleClick DART Cookie</h2>
        <p>
          Google is one of a third-party vendor on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to www.website.com and other sites on the internet. However, visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at the following URL – <a href="https://policies.google.com/technologies/ads" className="text-orange-500 hover:underline" target="_blank" rel="noreferrer">https://policies.google.com/technologies/ads</a>
        </p>

        <h2 className="text-lg font-bold text-slate-100 mt-4 mb-2">Consent</h2>
        <p>
          By using our website, you hereby consent to our Privacy Policy and agree to its Terms and Conditions.
        </p>
      </div>
    </div>
  );
}