import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact Us | MetalCalc.in',
  description: 'Get in touch with the MetalCalc.in team for feedback, suggestions, or advertising inquiries.',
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
          Please feel free to reach out to us using the email provided below.
        </p>

        <div className="bg-gray-900 border border-slate-700 rounded-lg p-5 text-center max-w-sm mx-auto">
          <span className="text-3xl block mb-2">✉️</span>
          <h2 className="text-lg font-bold text-slate-100 mb-1">Email Us</h2>
          <p className="text-slate-400 mb-4">We usually respond within 24-48 hours.</p>
          <a href="mailto:supportmetacalc@gmail.com" className="text-orange-500 font-mono font-bold hover:underline text-lg">
            supportmetacalc@gmail.com
          </a>
        </div>
        
        <p className="mt-8 text-center text-xs text-slate-500">
          * Note: We are a free utility tool. We do not sell metals or raw materials.
        </p>
      </div>
    </div>
  );
}