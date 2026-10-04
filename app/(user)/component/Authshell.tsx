import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

/* ---------- Shell: site name + subscription on top, centered card ---------- */

type ShellProps = {
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  width?: number;
};

export function AuthShell({ title, subtitle, children, footer, width = 420 }: ShellProps) {
  return (
    <div className="flex flex-col" style={{ minHeight: "70vh" }}>
      <header className="flex items-center justify-between gap-3 mb-10">
        <Link href="/signin" className="flex items-center gap-3 cursor-pointer">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}>
              <span style={{ fontSize: 18, fontWeight: 900, color: "#000" }}>⚙</span>
            </div>
            <div>
              <span style={{ fontSize: 17, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.02em" }}>MetaCalc<span style={{ color: "#f97316" }}>.in</span></span>
            </div>
          </Link>
        {/* <Link
          href="/subscription"
          className="rounded-lg border border-orange-500 px-3.5 py-2 text-sm font-bold text-orange-500 transition-colors hover:bg-orange-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
        >
          Subscription
        </Link> */}
      </header>

      <section className="w-full mx-auto" style={{ maxWidth: width }}>
        <div className="rounded-xl p-6 sm:p-7" style={{ background: "#111827", border: "1px solid #1e293b" }}>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", lineHeight: 1.25 }}>{title}</h1>
          {subtitle && (
            <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.6, marginTop: 6 }}>{subtitle}</p>
          )}
          <div className="mt-6">{children}</div>
        </div>

        {footer && (
          <div className="mt-5 text-center" style={{ color: "#94a3b8", fontSize: 14 }}>
            {footer}
          </div>
        )}
      </section>
    </div>
  );
}

/* ---------- Form primitives ---------- */

export const inputBase =
  "w-full rounded-lg border border-[#1e293b] bg-[#0b1220] text-[#f1f5f9] placeholder:text-[#475569] outline-none transition-colors " +
  "focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 " +
  "aria-[invalid=true]:border-red-500/70 " +
  "disabled:cursor-not-allowed disabled:border-[#1e293b] disabled:bg-[#0f1729] disabled:text-[#94a3b8]";

export const inputClass = `${inputBase} px-3.5 py-2.5 text-[15px]`;

type FieldProps = {
  id: string;
  label: string;
  optional?: boolean;
  hint?: ReactNode;
  error?: string;
  children: ReactNode;
};

export function Field({ id, label, optional, hint, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block mb-1.5" style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600 }}>
        {label}
        {optional && <span style={{ color: "#64748b", fontWeight: 500 }}> (optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5" style={{ color: "#f87171", fontSize: 12, lineHeight: 1.5 }}>
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5" style={{ color: "#64748b", fontSize: 12, lineHeight: 1.5 }}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean; loadingText?: string };

export function PrimaryButton({ loading, loadingText, children, disabled, className = "", ...rest }: ButtonProps) {
  return (
    <button
      {...rest}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={
        "w-full rounded-lg bg-orange-500 px-4 py-2.5 text-[15px] font-bold text-white transition-colors " +
        "hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-orange-500 " +
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] " +
        className
      }
    >
      {loading ? loadingText ?? "Please wait…" : children}
    </button>
  );
}

export function FormAlert({ tone, children }: { tone: "error" | "success"; children: ReactNode }) {
  const styles =
    tone === "error"
      ? { color: "#fca5a5", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.3)" }
      : { color: "#86efac", background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.3)" };

  return (
    <div role={tone === "error" ? "alert" : "status"} className="rounded-lg px-3.5 py-2.5" style={{ ...styles, fontSize: 13, lineHeight: 1.5 }}>
      {children}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-bold text-orange-500 hover:text-orange-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 rounded">
      {children}
    </Link>
  );
}