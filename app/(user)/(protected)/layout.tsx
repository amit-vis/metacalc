import type { Metadata } from "next";
import RequireAuth from "../component/Requireauth";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return <RequireAuth role="user">{children}</RequireAuth>;
}