// app/sell/page.tsx   (adjust folder to this page's real route)
import type { Metadata } from "next";
import RefundPolicyPage from "./recharge";
import { PLATFORM_NAME } from "../sell/service";

const SITE_URL = "https://www.metacalc.in"; // ⚠️ CONFIRM your real domain
const PAGE_PATH = "refund-policy";                    // ⚠️ set to this page's real route path

export const metadata: Metadata = {
  title: `Return & Refund Policy | ${PLATFORM_NAME}`,
  description:
    "When you unlock a lead you pay for access to a verified buyer's contact details, not a guaranteed sale. Read when unlock fees are non-refundable, when we return your money, and how to raise a review.",
  alternates: { canonical: `${SITE_URL}/${PAGE_PATH}` },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `Return & Refund Policy | ${PLATFORM_NAME}`,
    description:
      "Understand exactly what a lead unlock pays for, when fees are non-refundable, and the limited cases where we refund you as wallet credit or to your original payment method.",
    url: `${SITE_URL}/${PAGE_PATH}`,
    type: "website",
  },
};

export default function Page() {
  return <RefundPolicyPage />;
}