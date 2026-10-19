import { LockIcon } from "@/components/dashboard/Icons";

export function Masked({
  open,
  children,
}: {
  open: boolean;
  children: React.ReactNode;
}) {
  return (
    <td className="px-4 py-3">
      {open ? (
        <span className="text-slate-300">{children}</span>
      ) : (
        <span className="inline-flex items-center gap-1 text-slate-400">
          <LockIcon /> <span className="tracking-widest">••••••</span>
        </span>
      )}
    </td>
  );
}