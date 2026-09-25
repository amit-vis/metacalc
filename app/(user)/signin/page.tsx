import type { Metadata } from "next";
import { AuthShell, TextLink } from "../component/Authshell";
import SignInForm from "./Signinform";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return (
    <AuthShell
      title="Sign in to MetaCalc"
      subtitle="We'll send a one-time code to your mobile number or email."
      footer={<>New to MetaCalc? <TextLink href="/signup">Create an account</TextLink></>}
    >
      <SignInForm />
    </AuthShell>
  );
}