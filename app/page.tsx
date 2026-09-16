import type { Metadata } from "next";
import Link from "next/link";
import { ROUTES, MATERIALS, MATERIAL_COUNT } from "@/lib/data";
import { AD, SEOBlock } from "@/components/ui";

const home = ROUTES.find(r => r.id === "home")!;

export const metadata: Metadata = {
  title: home.metaTitle,
  description: home.metaDesc,
  alternates: { canonical: "/" },          // canonical only for the homepage
  openGraph: { title: home.metaTitle, description: home.metaDesc, url: "/" },
};

const calcs = ROUTES.filter(r => r.id !== "home");

export default function HomePage() {
  return (
    <div>
      <div className="text-center mb-8">
        <h1 style={{ fontSize: 28, fontWeight: 800, color: "#f1f5f9", lineHeight: 1.2, marginBottom: 8 }}>
          Free Metal Weight Calculator
        </h1>
        <p style={{ color: "#94a3b8", fontSize: 15, maxWidth: 620, margin: "0 auto", lineHeight: 1.7 }}>
          Calculate the weight of pipes, plates, round &amp; TMT bars, angles, channels, I-beams, hollow sections and bolts.
          {" "}{MATERIAL_COUNT} materials, Indian Standard reference weights, instant results in kg.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
        {calcs.map(r => (
          <Link key={r.id} href={`/${r.path}`} className="p-4 rounded-xl transition-all hover:border-orange-500 hover:bg-[#131c2e]"
            style={{ background: "#111827", border: "1px solid #1e293b" }}>
            <span style={{ fontSize: 28, display: "block", marginBottom: 8 }} aria-hidden>{r.icon}</span>
            <p style={{ color: "#e2e8f0", fontSize: 14, fontWeight: 700 }}>{r.label}</p>
            <p style={{ color: "#475569", fontSize: 10, marginTop: 4, lineHeight: 1.5 }}>/{r.path}</p>
          </Link>
        ))}
      </div>

      <AD position="Homepage Mid-Content" size="leaderboard" />

      <SEOBlock>
        <h2 style={{ color: "#e2e8f0", fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Why Use MetaCalc.in?</h2>
        <p>
          MetaCalc.in is a free metal weight calculator built for the Indian steel market — for engineering students,
          site engineers, fabricators, traders and purchase teams. Section weights follow Indian Standards
          (IS 808 for beams, channels and angles, IS 1239 for MS/GI pipes, IS 1786 for TMT bars), and every
          calculator shows the formula it uses so you can check the result yourself.
        </p>

        <h3 style={{ color: "#e2e8f0", fontSize: 15, fontWeight: 700, marginTop: 20, marginBottom: 8 }}>Calculators Available</h3>
        <ul className="space-y-1.5">
          {calcs.map(r => (
            <li key={r.id}>
              <Link href={`/${r.path}`} style={{ color: "#f97316", fontWeight: 700 }}>{r.h1 || r.label}</Link>
              {r.subtitle && <> — {r.subtitle}</>}
            </li>
          ))}
        </ul>

        <h3 style={{ color: "#e2e8f0", fontSize: 15, fontWeight: 700, marginTop: 20, marginBottom: 8 }}>Supported Materials</h3>
        <p>{Object.keys(MATERIALS).join(", ")}.</p>

        <h3 style={{ color: "#e2e8f0", fontSize: 15, fontWeight: 700, marginTop: 20, marginBottom: 8 }}>How Accurate Are the Results?</h3>
        <p>
          Results are theoretical weights from nominal dimensions and standard densities (7,850 kg/m³ for mild steel).
          Real material is rolled within tolerances, so weighbridge weight can differ by a few percent. Cost figures
          use indicative market rates (excluding GST) and are for rough budgeting only.
        </p>
      </SEOBlock>
      <AD position="Homepage Bottom" size="banner" />
    </div>
  );
}