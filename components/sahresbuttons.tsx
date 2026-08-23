"use client";
import { useState, useCallback } from "react";
import jsPDF from "jspdf";

// ─── Types ────────────────────────────────────────────────────
export interface CalcInput {
  label: string;   // "Outer Diameter (OD)"
  value: string;   // "60.3"
  unit: string;    // "mm"
}

export interface ShareData {
  calcType?: string;       // "Round Pipe" | "Flat Bar" | "ISMB Beam" etc.
  category?: string;       // "Pipe / Tube" | "Plate / Sheet" etc.
  material?: string;       // "Mild Steel (IS 2062)"
  inputs: CalcInput[];    // dynamic — har calculator ke inputs alag hain
  unitWeight: number;     // kg mein
  pieces: number;
  totalWeight: number;
  density: number;
  costPerKg: number;
  totalCost: number;
}

// ─── Weight formatter (tera existing logic) ──────────────────
const fmt = (w: number): string => {
  if (w < 0.01) return `${(w * 1000).toFixed(2)} gm`;
  if (w < 1) return `${(w * 1000).toFixed(1)} gm`;
  return `${w.toFixed(3)} kg`;
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  1. WHATSAPP SHARE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function buildWhatsAppText(d: ShareData): string {
  const inputLines = d.inputs
    ?.map((i) => `• ${i.label}: ${i.value} ${i.unit}`)
    .join("\n");

  let text = `📐 *MetalCalc.in — ${d.calcType} Weight*\n`;
  text += `━━━━━━━━━━━━━━━━━━\n`;
  text += `🏗️ *Material:* ${d.material}\n\n`;
  text += `📏 *Dimensions:*\n${inputLines}\n\n`;
  text += `⚖️ *Result:*\n`;
  text += `• Unit Weight: *${fmt(d.unitWeight)}*\n`;
  if (d.pieces > 1) {
    text += `• Total (${d.pieces} pcs): *${fmt(d.totalWeight)}*\n`;
  }
  text += `• Est. Cost: *₹${d.totalCost.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}*\n`;
  text += `━━━━━━━━━━━━━━━━━━\n`;
  text += `🔗 Free calculator: https://metacalc.in`;

  return text;
}

function shareOnWhatsApp(d: ShareData) {
  const text = encodeURIComponent(buildWhatsAppText(d));
  window.open(`https://wa.me/?text=${text}`, "_blank");
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  2. COPY TO CLIPBOARD
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function buildCopyText(d: ShareData): string {
  const inputLines = d.inputs
    .map((i) => `${i.label}: ${i.value} ${i.unit}`)
    .join(" | ");

  let text = `${d.calcType} — ${d.material}\n`;
  text += `${inputLines}\n`;
  text += `Unit Weight: ${fmt(d.unitWeight)}`;
  if (d.pieces > 1) {
    text += ` | Total (${d.pieces} pcs): ${fmt(d.totalWeight)}`;
  }
  text += ` | Est. Cost: ₹${d.totalCost.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  text += `\n— metacalc.in`;

  return text;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  3. PDF GENERATION
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function generatePDF(d: ShareData) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210;
  const margin = 18;
  const contentW = W - margin * 2;
  let y = 0;

  const COLORS = {
    bg:       [21, 26, 40] as [number, number, number],
    card:     [30, 38, 56] as [number, number, number],
    orange:   [249, 115, 22] as [number, number, number],
    green:    [74, 222, 128] as [number, number, number],
    white:    [241, 245, 249] as [number, number, number],
    gray:     [148, 163, 184] as [number, number, number],
    dimGray:  [71, 85, 105] as [number, number, number],
    border:   [40, 50, 70] as [number, number, number],
  };

  // ── Full page background ──
  doc.setFillColor(...COLORS.bg);
  doc.rect(0, 0, 210, 297, "F");

  // ── Header bar ──
  y = 12;
  doc.setFillColor(...COLORS.card);
  doc.roundedRect(margin, y, contentW, 20, 3, 3, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(...COLORS.orange);
  doc.text("MetalCalc", margin + 6, y + 13);

  const brandW = doc.getTextWidth("MetalCalc");
  doc.setTextColor(212, 168, 67); // gold
  doc.text(".in", margin + 6 + brandW, y + 13);

  // Report badge
  doc.setFillColor(...COLORS.orange);
  doc.roundedRect(W - margin - 62, y + 4, 56, 12, 2, 2, "F");
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text("WEIGHT REPORT", W - margin - 59, y + 12);

  // ── Date & Ref ──
  y += 25;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.gray);
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", hour12: true,
  });
  doc.text(`Generated: ${dateStr}`, margin, y);

  const refNo = `MC-${d.calcType?d.calcType.replace(/\s/g, "").substring(0, 4).toUpperCase(): ""}-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  doc.text(`Ref: ${refNo}`, W - margin, y, { align: "right" });

  // ── Product Type Card ──
  y += 6;
  doc.setFillColor(...COLORS.card);
  doc.roundedRect(margin, y, contentW, 18, 3, 3, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.orange);
  doc.text("PRODUCT TYPE", margin + 6, y + 7);

  doc.setFontSize(14);
  doc.setTextColor(...COLORS.white);
  doc.text(d.calcType ? d.calcType:"", margin + 6, y + 15);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.gray);
  doc.text(`Category: ${d.category}`, W - margin - 6, y + 15, { align: "right" });

  // ── Input Parameters ──
  y += 26;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.orange);
  doc.text("INPUT PARAMETERS", margin, y);

  // Orange underline
  doc.setDrawColor(...COLORS.orange);
  doc.setLineWidth(0.6);
  doc.line(margin, y + 2, margin + 48, y + 2);

  y += 10;
  const allInputs = [
    { label: "Material", value: d.material, unit: "" },
    ...d.inputs,
    { label: "Quantity", value: String(d.pieces), unit: "pcs" },
    { label: "Density", value: d.density.toLocaleString(), unit: "kg/m\u00B3" },
  ];

  const colW = contentW / 2;
  for (let i = 0; i < allInputs.length; i += 2) {
    const left = allInputs[i];
    const right = allInputs[i + 1];

    // Left
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.dimGray);
    doc.text(left.label.toUpperCase(), margin + 2, y);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...COLORS.white);
    doc.text(`${left.value} ${left.unit}`.trim(), margin + 2, y + 6);

    // Right (agar hai toh)
    if (right) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(...COLORS.dimGray);
      doc.text(right.label.toUpperCase(), margin + colW + 2, y);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(...COLORS.white);
      doc.text(`${right.value} ${right.unit}`.trim(), margin + colW + 2, y + 6);
    }

    // Row divider
    y += 11;
    doc.setDrawColor(...COLORS.border);
    doc.setLineWidth(0.2);
    doc.line(margin, y, W - margin, y);
    y += 5;
  }

  // ── Result Card (Hero Section) ──
  y += 4;
  const resultH = d.pieces > 1 ? 40 : 34;
  doc.setFillColor(26, 30, 46);
  doc.roundedRect(margin, y, contentW, resultH, 4, 4, "F");

  // Orange left accent bar
  doc.setFillColor(...COLORS.orange);
  doc.rect(margin, y, 2, resultH, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.orange);
  doc.text("CALCULATION RESULT", margin + 8, y + 8);

  // Unit Weight — big number
  doc.setFontSize(24);
  doc.setTextColor(...COLORS.white);
  doc.text(fmt(d.unitWeight), margin + 8, y + 22);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.gray);
  doc.text("Unit Weight (per piece)", margin + 8, y + 28);

  if (d.pieces > 1) {
    // Total Weight on right
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...COLORS.green);
    doc.text("TOTAL WEIGHT", W - margin - 8, y + 8, { align: "right" });

    doc.setFontSize(20);
    doc.text(fmt(d.totalWeight), W - margin - 8, y + 22, { align: "right" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.gray);
    doc.text(`${d.pieces} pcs x ${fmt(d.unitWeight)}`, W - margin - 8, y + 28, { align: "right" });
  }

  y += resultH + 6;

  // ── Cost Estimate ──
  doc.setFillColor(...COLORS.card);
  doc.roundedRect(margin, y, contentW, 16, 3, 3, "F");

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.dimGray);
  doc.text("EST. COST (APPROX.)", margin + 6, y + 6);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(...COLORS.green);
  const costStr = `\u20B9${d.totalCost.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  doc.text(costStr, margin + 6, y + 13);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.dimGray);
  doc.text("RATE USED", margin + 70, y + 6);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.white);
  doc.text(`\u20B9${d.costPerKg}/kg`, margin + 70, y + 13);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.5);
  doc.setTextColor(...COLORS.dimGray);
  doc.text("* Market rates may vary. For estimation only.", W - margin - 6, y + 13, { align: "right" });

  // ── Footer ──
  const footerY = 275;
  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(0.2);
  doc.line(margin, footerY, W - margin, footerY);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(...COLORS.dimGray);
  doc.text(
    "This report is for estimation purposes only. Actual weights may vary by \u00B15% depending on manufacturing tolerances.",
    margin, footerY + 5
  );
  doc.text(
    "Calculations based on IS 808 / IS 1161 standards. No professional liability assumed.",
    margin, footerY + 10
  );

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...COLORS.orange);
  doc.text("metacalc.in", W / 2, 291, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(...COLORS.gray);
  doc.text("Free Engineering Weight Calculators", W / 2, 295, { align: "center" });

  // ── Save ──
  const fileName = `MetalCalc_${d.calcType?d.calcType.replace(/\s+/g, "_"):""}_${now.toISOString().slice(0, 10)}.pdf`;
  doc.save(fileName);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export default function ShareActions({ data }: { data: ShareData }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(buildCopyText(data));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const ta = document.createElement("textarea");
      ta.value = buildCopyText(data);
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [data]);

  return (
    <div
      className="mt-3 flex gap-2 animate-in fade-in slide-in-from-bottom-2 duration-500"
      style={{ animationFillMode: "both", animationDelay: "200ms" }}
    >
      {/* WhatsApp */}
      <button
        onClick={() => shareOnWhatsApp(data)}
        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold text-sm transition-all active:scale-[0.97]"
        style={{ background: "#25D366", color: "#fff" }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Share
      </button>

      {/* PDF Download */}
      <button
        onClick={() => generatePDF(data)}
        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold text-sm transition-all active:scale-[0.97]"
        style={{
          background: "rgba(30,38,56,0.8)",
          color: "#f1f5f9",
          border: "1px solid rgba(249,115,22,0.3)",
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="12" y1="18" x2="12" y2="12" />
          <polyline points="9 15 12 18 15 15" />
        </svg>
        PDF
      </button>

      {/* Copy */}
      <button
        onClick={handleCopy}
        className="flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg font-semibold text-sm transition-all active:scale-[0.97]"
        style={{
          background: "rgba(30,38,56,0.8)",
          color: copied ? "#4ade80" : "#94a3b8",
          border: `1px solid ${copied ? "rgba(74,222,128,0.3)" : "#1e293b"}`,
        }}
      >
        {copied ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        )}
        {copied ? "Done" : "Copy"}
      </button>
    </div>
  );
}