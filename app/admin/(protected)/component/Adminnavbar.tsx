"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { clearAuth, getUser } from "@/lib/auth/store";
import { logout } from "@/lib/api/auth";
// import { logout } from "@/lib/api/auth"; // apna logout API (rt cookie clear karne ke liye)

const NAV = [
  { key: "assign", label: "Assign Leads", href: "/admin/dashboard" },
  { key: "payments", label: "Payment Log", href: "/admin/paymentLog" },
];

export default function AdminNavbar({ active }: { active: "assign" | "payments" }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const user: any = getUser();

  // click outside → dropdown band
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  async function handleSignout() {
    try {
      await logout(); // backend se rt cookie clear karao
    } catch {
      /* ignore */
    } finally {
      clearAuth();
      router.replace("/admin/signin");
    }
  }

  return (
    <header className="h-14 shrink-0 border-b border-slate-800 bg-slate-900/60 backdrop-blur flex items-center justify-between px-4">
      {/* Left — logo + name */}
      <Link href="/admin/dashboard/assign-leads" className="flex items-center gap-2">
        {/* TODO: apna logo yahan lagao */}
        <div className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fb923c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 3v18h18" />
            <path d="M7 14l4-4 3 3 5-6" />
          </svg>
        </div>
        <span className="text-[14px] font-bold text-slate-100">
          YourApp <span className="text-slate-500 font-medium">Admin</span>
        </span>
      </Link>

      {/* Middle — nav */}
      <nav className="hidden sm:flex items-center gap-1">
        {NAV.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={`text-[13px] font-medium px-3 py-1.5 rounded-lg transition ${
              active === item.key
                ? "bg-orange-500/10 text-orange-400 border border-orange-500/20"
                : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Right — user icon + dropdown */}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setOpen((o) => !o)}
          className="w-9 h-9 rounded-full border border-slate-800 bg-slate-800/60 hover:bg-slate-700/60 flex items-center justify-center text-slate-300 transition"
          aria-label="Account menu"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-800 bg-slate-900 shadow-xl overflow-hidden z-50">
            {user?.userName && (
              <div className="px-3 py-2.5 border-b border-slate-800">
                <p className="text-[13px] font-medium text-slate-100 truncate">
                  {user.userName}
                </p>
                {user?.phoneNumber && (
                  <p className="text-[11px] text-slate-500 truncate">
                    {user.phoneNumber}
                  </p>
                )}
              </div>
            )}
            <button
              onClick={handleSignout}
              className="w-full flex items-center gap-2 px-3 py-2.5 text-[13px] font-medium text-red-400 hover:bg-red-500/10 transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}