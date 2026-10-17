import type { Metadata } from "next";
import { ROUTES} from "@/lib/data";
import MainHomePage from "./homepage";

const home = ROUTES.find(r => r.id === "home")!;

export const metadata: Metadata = {
  title: home.metaTitle,
  description: home.metaDesc,
  alternates: { canonical: "/" },          // canonical only for the homepage
  openGraph: { title: home.metaTitle, description: home.metaDesc, url: "/" },
};


export default function HomePage() {
  return (
    <MainHomePage/>
  );
}