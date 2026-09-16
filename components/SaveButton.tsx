"use client";
import React, { useState, useCallback } from "react";
import Link from "next/link";
import { saveCalc } from "@/lib/calcDB";

interface SaveButtonProps {
  calcType: string;
  category: string;
  material: string;
  inputs: { label: string; value: string; unit: string }[];
  unitWeight: number;
  pieces: number;
  totalWeight: number;
  density: number;
  costPerKg: number | null;
  totalCost: number | null;
}

export default function SaveButton(props: SaveButtonProps) {
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showNote, setShowNote] = useState(false);
  const [note, setNote] = useState("");
  const [count, setCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleSave = useCallback(async () => {
    if (saving || saved) return;
    setSaving(true);
    setError(null);
    try {
      await saveCalc({
        calcType: props.calcType,
        category: props.category,
        material: props.material,
        inputs: props.inputs,
        unitWeight: props.unitWeight,
        pieces: props.pieces,
        totalWeight: props.totalWeight,
        density: props.density,
        costPerKg: props.costPerKg,
        totalCost: props.totalCost,
        note: note.trim() || undefined,
      });
      setSaved(true);
      setCount(c => c + 1);
      setTimeout(() => {
        setSaved(false);
        setNote("");
        setShowNote(false);
      }, 2000);
    } catch (err) {
      console.error("Save failed:", err);
      setError("Could not save — browser storage may be disabled (e.g. private mode).");
    } finally {
      setSaving(false);
    }
  }, [props, note, saving, saved]);

  return (
    <div className="mt-3">
      <div className="flex items-center gap-2">
        {/* Save Button */}
        <button
          onClick={() => {
            if (showNote) handleSave();
            else setShowNote(true);
          }}
          disabled={saving}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all text-[12px] font-semibold"
          style={{
            background: saved
              ? "rgba(74,222,128,0.15)"
              : "rgba(249,115,22,0.1)",
            color: saved ? "#4ade80" : "#f97316",
            border: `1.5px solid ${saved ? "#4ade80" : "#f9731640"}`,
            cursor: saving ? "wait" : "pointer",
          }}
        >
          {saved ? (
            <>
              <span>✓</span> Saved!
            </>
          ) : saving ? (
            <>
              <span className="animate-spin">⏳</span> Saving...
            </>
          ) : showNote ? (
            <>
              <span>💾</span> Save Now
            </>
          ) : (
            <>
              <span>📌</span> Save Calculation
            </>
          )}
        </button>

        {/* View Saved link */}
        {count > 0 && !saved && (
          <Link
            href="/saved"
            className="text-[11px] font-medium px-2 py-1.5 rounded"
            style={{ color: "#64748b", background: "rgba(100,116,139,0.08)" }}
          >
            View Saved →
          </Link>
        )}

        {/* Cancel */}
        {showNote && !saved && (
          <button
            onClick={() => {
              setShowNote(false);
              setNote("");
            }}
            className="text-[11px] px-2 py-1.5 rounded"
            style={{ color: "#475569" }}
          >
            Cancel
          </button>
        )}
      </div>

      {/* Optional Note Field */}
      {showNote && !saved && (
        <div className="mt-2 flex items-center gap-2">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note (optional)... e.g. 'Site A railing'"
            className="flex-1 px-3 py-2 rounded-lg outline-none text-[12px]"
            style={{
              background: "#0f172a",
              color: "#f1f5f9",
              border: "1.5px solid #334155",
            }}
            maxLength={100}
            aria-label="Note for this calculation"
            onKeyDown={(e) => { if (e.key === "Enter") handleSave(); if (e.key === "Escape") { setShowNote(false); setNote(""); } }}
            autoFocus
          />
        </div>
      )}
      {error && <p className="mt-1 text-[11px]" style={{ color: "#ef4444" }}>{error}</p>}
      <p className="mt-1 text-[10px]" style={{ color: "#475569" }}>Saved only on this device/browser.</p>
    </div>
  );
}