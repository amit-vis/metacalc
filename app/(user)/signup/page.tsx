import type { Metadata } from "next";
import { AuthShell, TextLink } from "../component/Authshell";
import SignUpForm from "./Signupform";

export const metadata: Metadata = {
  title: "Create account",
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <AuthShell
      title="Create your MetaCalc account"
      subtitle="We'll verify your mobile number with a one-time code."
      width={560}
      footer={<>Already have an account? <TextLink href="/signin">Sign in</TextLink></>}
    >
      <SignUpForm />
    </AuthShell>
  );
}