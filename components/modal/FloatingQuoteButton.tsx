"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import QuoteModal from "./QuoteModal";
import { leadForm } from "@/lib/api/form";

const PATH_TO_REQUIREMENT: Record<string, string> = {
  "circle-plate-weight-calculator": "Circle / Round Plate / Disc",
  "plate-weight-calculator": "MS Plate (IS 2062)",
  "angle-weight-calculator": "MS Equal Angle (ISA)",
  "beam-weight-calculator": "ISMB — Medium Beam",
  "channel-weight-calculator": "ISMC — Medium Channel",
  "pipe-weight-calculator": "MS Round Pipe (IS 1239)",
  "round-bar-weight-calculator": "MS Round Bar / Rod",
  "flat-bar-weight-calculator": "MS Flat Bar (Patti)",
  "square-bar-weight-calculator": "MS Square Bar",
  "tmt-bar-weight-calculator": "TMT Bar / Rebar (Fe 500 / 550D)",
  "hollow-section-weight-calculator": "Square Hollow (SHS)",
  "bolt-weight-calculator": "Hex Bolt & Nut",
};

export default function FloatingQuoteButton() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "";
  const lastSeg = pathname.split("/").filter(Boolean).pop() || "";
  const defaultReq = PATH_TO_REQUIREMENT[lastSeg] || "";

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-5 z-40 px-5 py-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-[14px] font-extrabold shadow-xl shadow-orange-500/30 transition flex flex-col items-center gap-2 leading-tight"
      >
          <span className="flex items-center gap-1.5 text-[14px] font-extrabold">📦 Bulk Order Enquiry</span>
  <span className="text-[10px] font-medium opacity-90">Get best factory price</span>
      </button>

      <QuoteModal
        open={open}
        onClose={() => setOpen(false)}
        defaultRequirement={defaultReq}
        // existingUser={...}   // agar logged-in user hai to yaha pass kar
        onSubmit={async (data) => {
          await leadForm(data);
        }}
      />
    </>
  );
}