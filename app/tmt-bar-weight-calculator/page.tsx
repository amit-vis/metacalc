import { Metadata } from "next";
import { ROUTES } from "@/lib/data";
import TMTBarClient from "./Tmtbarclient";

const route = ROUTES.find(r => r.id === "tmt")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: { canonical: `https://metalcalc.in/${route.path}` },
};

export default function TMTBarPage() {
  return <TMTBarClient route={route} />;
}