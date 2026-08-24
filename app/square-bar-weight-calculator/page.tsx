import { Metadata } from "next";
import { ROUTES } from "@/lib/data";
import SquareBarClient from "./Squarebarclient";

const route = ROUTES.find(r => r.id === "squarebar")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: { canonical: `https://metalcalc.in/${route.path}` },
};

export default function SquareBarPage() {
  return <SquareBarClient route={route} />;
}