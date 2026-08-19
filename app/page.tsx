import Link from "next/link";
import { ROUTES } from "@/lib/data";
import { AD, SEOBlock } from "@/components/ui";

export default function HomePage() {
  return (
    <div>
      <div className="text-center mb-8">
        <h1 style={{ fontSize: 28, fontWeight: 800, color: "#f1f5f9", lineHeight: 1.2, marginBottom: 8 }}>
          Free Metal Weight Calculator
        </h1>
        <p style={{ color: "#94a3b8", fontSize: 15, maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>
          Calculate weight of pipes, plates, round bars, angles, bolts, channels and I-beams. Supports 12 materials with accurate density values.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
        {ROUTES.filter(r => r.id !== "home").map(r => (
          <Link key={r.id} href={`/${r.path}`} className="p-4 rounded-xl cursor-pointer transition-all group hover:border-orange-500 hover:bg-[#131c2e]"
            style={{ background: "#111827", border: "1px solid #1e293b" }}>
            <span style={{ fontSize: 28, display: "block", marginBottom: 8 }}>{r.icon}</span>
            <p style={{ color: "#e2e8f0", fontSize: 14, fontWeight: 700 }}>{r.label}</p>
            <p style={{ color: "#475569", fontSize: 10, marginTop: 4, lineHeight: 1.5 }}>/{r.path}</p>
          </Link>
        ))}
      </div>

      <AD position="Homepage Mid-Content" size="leaderboard" />

      <SEOBlock>
        <h2 style={{ color: "#e2e8f0", fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Why Use MetalCalc.in?</h2>
        <p>MetalCalc.in is India&apos;s most accurate free metal weight calculator, designed for engineering students, fabricators, and small-scale manufacturers.</p>
        <h3 style={{ color: "#e2e8f0", fontSize: 15, fontWeight: 700, marginTop: 20, marginBottom: 8 }}>Calculators Available</h3>
        <p><strong style={{ color: "#f97316" }}>Pipe Weight Calculator</strong> — Round pipes (NB ½″ to 24″), square tubes...</p>
      </SEOBlock>
      <AD position="Homepage Bottom" size="banner" />
    </div>
  );
}