import type { Metadata } from "next";
import OtpForm from "./Otpform";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Verify OTP",
  robots: { index: false, follow: false },
};

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="p-6 text-center text-slate-400">Loading…</div>}>
  <OtpForm />
  </Suspense>
);
}