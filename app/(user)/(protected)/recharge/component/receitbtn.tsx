"use client";
import { downloadRechargeReceipt } from "@/lib/api/lead";
import { useState } from "react";

export function ReceiptButton({ rechargeId }: { rechargeId: string }) {
  const [loading, setLoading] = useState(false);

  async function handleDownload() {
    if (loading) return;
    setLoading(true);
    try {
      const blob = await downloadRechargeReceipt(rechargeId);

      // agar error aaya to blob JSON hoga, PDF nahi
      if (blob.type.includes("json")) {
        const text = await blob.text();
        console.error("Server error:", text);
        alert(JSON.parse(text)?.message ?? "Receipt error");
        return;
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `receipt-${rechargeId.slice(0, 8)}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Receipt failed:", e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
      className="text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800/60 transition disabled:opacity-40"
    >
      {loading ? "Downloading…" : "Receipt"}
    </button>
  );
}