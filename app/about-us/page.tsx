import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us | MetalCalc.in',
  description: 'Learn more about MetalCalc.in, the free metal weight calculator for engineers and fabricators.',
};

export default function AboutUs() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex items-center gap-2 mb-6 text-xs">
        <Link href="/" className="text-orange-500 hover:underline">Home</Link>
        <span className="text-slate-600">›</span>
        <span className="text-slate-400">About Us</span>
      </div>
      
      <h1 className="text-3xl font-extrabold text-slate-100 mb-6">About MetalCalc.in</h1>
      
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 space-y-4 text-slate-300 leading-relaxed text-sm">
        <p>
          Welcome to <strong className="text-orange-500">MetalCalc.in</strong>, your number one source for accurate and fast metal weight calculations. We are dedicated to providing you with the very best calculation tools, with an emphasis on accuracy, ease of use, and comprehensive material databases.
        </p>
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">Our Mission</h2>
        <p>
          Our mission is to simplify complex engineering calculations for professionals and students alike. Whether you are a mechanical engineer, a fabricator, a contractor, or an engineering student, estimating material weight and cost should not take up your valuable time.
        </p>
        <p>
          We created this platform to offer a 100% free, reliable, and accessible tool that works seamlessly on both desktop and mobile devices. 
        </p>
        <h2 className="text-lg font-bold text-slate-100 mt-6 mb-2">Who We Serve</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Fabricators & Manufacturers:</strong> For quick Bill of Materials (BOM) estimation.</li>
          <li><strong>Engineering Students:</strong> For checking assignment calculations and project work.</li>
          <li><strong>Procurement Managers:</strong> To verify supplier weights and estimate costs.</li>
        </ul>
        <p className="mt-4">
          We hope you enjoy our calculators as much as we enjoy offering them to you. If you have any questions or comments, please do not hesitate to contact us.
        </p>
      </div>
    </div>
  );
}