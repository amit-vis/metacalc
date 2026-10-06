// components/BuyCta.tsx
"use client";
import { useEnquiry } from "@/components/Enquirycontext";

export function BuyCta({ requirement }: { requirement?: string }) {
  const { openEnquiry } = useEnquiry();
  return (
    <div className="mt-3 flex items-center justify-between gap-3 rounded-xl p-4 bg-orange-500/10 border border-orange-500/20">
      <div>
        <p className="text-slate-100 text-[13px] font-bold">Want to buy this material?</p>
        <p className="text-slate-400 text-[12px]">Get quotes from up to 3 verified sellers — free.</p>
      </div>
      <button
        onClick={() => openEnquiry(requirement)}
        className="shrink-0 px-4 py-2 rounded-lg text-white text-[13px] font-bold whitespace-nowrap"
        style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}
      >
        Get Quotes →
      </button>
    </div>
  );
}