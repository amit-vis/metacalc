import type { Metadata } from "next";
import OtpForm from "./Otpform";

export const metadata: Metadata = {
  title: "Verify OTP",
  robots: { index: false, follow: false },
};

export default function VerifyOtpPage() {
  return <OtpForm />;
}