import { Metadata } from "next";
import IS808Client from "./IS808Client";
import { ROUTES } from "@/lib/data";

const route = ROUTES.find(r => r.id === "is808") || {
  id: "is808",
  path: "is-808-steel-table",
  label: "IS 808 Steel Table",
  icon: "📋",
  h1: "IS 808 Steel Section Table — Searchable",
  subtitle: "Search 100+ standard structural steel sections — ISMB beams, ISMC channels, ISA angles, ISLB, ISWB, ISHB — with full dimensions and section properties from IS 808.",
  metaTitle: "IS 808 Steel Table — ISMB, ISMC, ISA Weight & Properties | MetalCalc",
  metaDesc: "Searchable IS 808 steel section table with weight per metre, dimensions, moment of inertia (Ixx), section modulus (Zxx) for all ISMB, ISLB, ISWB, ISHB, ISMC, ISLC, and ISA sections. Free engineering reference.",
  faq: [],
};

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: { canonical: `https://metalcalc.in/${route.path}` },
  openGraph: {
    title: route.metaTitle,
    description: route.metaDesc,
    url: `https://metalcalc.in/${route.path}`,
    type: "website",
  },
};

export default function IS808Page() {
  return (
    <main className="min-h-screen p-4 pb-20" style={{ background: "#0a0f1a", maxWidth: 900, margin: "0 auto" }}>
      <IS808Client route={route} />
    </main>
  );
}