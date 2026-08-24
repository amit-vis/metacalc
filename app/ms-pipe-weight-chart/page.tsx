import { Metadata } from "next";
import { ROUTES } from "@/lib/data";
import PipeChartClient from "./Pipechartclient";

const route = ROUTES.find(r => r.id === "pipechart")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
  alternates: { canonical: `https://metalcalc.in/${route.path}` },
};

export default function PipeChartPage() {
  return <PipeChartClient route={route} />;
}