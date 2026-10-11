export function Th({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <th className={`px-4 py-3 font-medium ${className}`}>{children}</th>;
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
        {title}
      </p>
      <div className="rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-1 divide-y divide-slate-800/60">
        {children}
      </div>
    </div>
  );
}

export function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 py-1.5">
      <span className="text-[12px] text-slate-500 shrink-0">{label}</span>
      <span className="text-[13px] text-slate-200 text-right break-words">{value}</span>
    </div>
  );
}

export function Badge({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone: "emerald" | "amber" | "slate";
}) {
  const cls =
    tone === "emerald"
      ? "bg-emerald-500/10 text-emerald-400"
      : tone === "slate"
      ? "bg-slate-500/10 text-slate-300"
      : "bg-amber-500/10 text-amber-400";
  return (
    <span className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-semibold ${cls}`}>
      {children}
    </span>
  );
}