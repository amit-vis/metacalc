
import RequireAuth from "../../(user)/component/Requireauth";


export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return <RequireAuth role="admin">{children}</RequireAuth>;
}