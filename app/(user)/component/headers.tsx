import { AccountIcon, CardIcon, LogoutIcon, UserIcon } from "@/components/dashboard/Icons"
import { logout } from "@/lib/api/auth";
import Link from "next/link";
import { useState } from "react";

export const HeaderDefault = ({ USER_NAME }: { USER_NAME: string }) => {
      const [menuOpen, setMenuOpen] = useState(false);

      async function handleLogout() {
        await logout(); 
        window.location.href = "/signin";
      }
    return (
          <header className="h-14 shrink-0 flex items-center justify-between px-4 border-b border-slate-800 bg-slate-950">
        
          <Link href="/" className="flex items-center gap-3 cursor-pointer">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}>
              <span style={{ fontSize: 18, fontWeight: 900, color: "#000" }}>⚙</span>
            </div>
            <div>
              <span style={{ fontSize: 17, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.02em" }}>MetaCalc<span style={{ color: "#f97316" }}>.in</span></span>
            </div>
          </Link>

          <div className="relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="h-9 w-9 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center text-[14px] hover:bg-orange-600"
            >
              {USER_NAME.charAt(0).toUpperCase()}
            </button>

            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 mt-2 w-52 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl shadow-black/50 py-1 z-20">
                  <div className="px-3 py-2 border-b border-slate-800">
                    <p className="text-[13px] font-semibold text-slate-100 truncate">{USER_NAME}</p>
                  </div>
                  <a href="/personaldetails">
                  <MenuRow icon={<UserIcon />} label="Personal details" onClick={() => setMenuOpen(false)} />
                  </a>
                  <a href="/recharge">
                  <MenuRow icon={<CardIcon />} label="Subscription & payment" onClick={() => setMenuOpen(false)} />
                  </a>
                  <a href="/account">
                  <MenuRow icon={<AccountIcon />} label="Account settings" onClick={() => setMenuOpen(false)} />
                  </a>
                  <div className="my-1 border-t border-slate-800" />
                  <MenuRow icon={<LogoutIcon />} label="Sign out" danger onClick={handleLogout} />
                </div>
              </>
            )}
          </div>
        </header>
    )
}

function MenuRow({
  icon,
  label,
  onClick,
  danger,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3 py-2 text-[13px] hover:bg-slate-800/60 ${
        danger ? "text-red-400" : "text-slate-200"
      }`}
    >
      <span className="shrink-0">{icon}</span>
      {label}
    </button>
  );
}