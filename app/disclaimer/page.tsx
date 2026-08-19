import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Disclaimer | MetalCalc.in',
  description: 'Legal disclaimer and terms of use for MetalCalc.in calculations.',
};

export default function Disclaimer() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex items-center gap-2 mb-6 text-xs">
        <Link href="/" className="text-orange-500 hover:underline">Home</Link>
        <span className="text-slate-600">›</span>
        <span className="text-slate-400">Disclaimer</span>
      </div>
      
      <h1 className="text-3xl font-extrabold text-slate-100 mb-6">Disclaimer</h1>
      
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 space-y-4 text-slate-300 leading-relaxed text-sm">
        <p><strong>Last Updated:</strong> August 2026</p>
        
        <h2 className="text-lg font-bold text-slate-100 mt-4 mb-2">For Estimation Purposes Only</h2>
        <p>
          The calculators and data provided on <strong className="text-orange-500">MetalCalc.in</strong> are strictly for general estimation and educational purposes. While we strive to ensure that the formulas and density values used are as accurate as possible, theoretical weight often differs from actual scale weight due to manufacturing tolerances, material variations, and surface finishes.
        </p>

        <h2 className="text-lg font-bold text-slate-100 mt-4 mb-2">No Professional Liability</h2>
        <p>
          The information on this website should <strong>not</strong> be used as the sole basis for critical structural engineering, final cost estimations, purchasing decisions, or safety-critical designs. Always consult with a certified structural engineer or refer to official manufacturer specifications for critical applications.
        </p>

        <p>
          MetalCalc.in, its developers, and owners shall not be held liable for any direct, indirect, incidental, or consequential damages, losses, or expenses arising from the use of, or inability to use, our calculators and data.
        </p>
      </div>
    </div>
  );
}