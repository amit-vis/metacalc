import { Metadata } from "next";
import SavedClient from "./SavedClient";

export const metadata: Metadata = {
  title: "Saved Calculations — MetalCalc.in",
  description: "View, compare and manage your saved metal weight calculations. All data stored offline on your device using IndexedDB.",
  robots: "noindex",  // don't index personal data page
};

export default function SavedPage() {
  return (
    <main className="min-h-screen p-4 pb-20" style={{ background: "#0a0f1a", maxWidth: 900, margin: "0 auto" }}>
      <SavedClient />
    </main>
  );
}