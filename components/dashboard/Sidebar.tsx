// components/dashboard/Sidebar.tsx
"use client";

import Link from "next/link";
import { LogoMark, LeadsIcon, ChevronIcon } from "./Icons";

type NavKey = "leads";

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
  active?: NavKey;
  onSelect?: (key: NavKey) => void;
}

export default function Sidebar({ open, onToggle, active = "leads", onSelect }: SidebarProps) {
  return (
    <aside
      className={`${open ? "w-60" : "w-16"} shrink-0 border-r border-slate-800 bg-slate-950 flex flex-col transition-all duration-200`}
    >
      <Link href="/" className="flex items-center gap-3 cursor-pointer">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}>
              <span style={{ fontSize: 18, fontWeight: 900, color: "#000" }}>⚙</span>
            </div>
            <div>
              <span style={{ fontSize: 17, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.02em" }}>MetaCalc<span style={{ color: "#f97316" }}>.in</span></span>
            </div>
          </Link>

      {/* nav */}
      <nav className="flex-1 py-3">
        <NavItem
          icon={<LeadsIcon />}
          label="Leads"
          open={open}
          active={active === "leads"}
          onClick={() => onSelect?.("leads")}
        />
        {/* aage aur options yahan add karein */}
      </nav>

      {/* collapse toggle */}
      <button
        onClick={onToggle}
        className="h-11 flex items-center gap-2 px-4 text-slate-500 hover:text-slate-300 border-t border-slate-800 text-[13px]"
      >
        <ChevronIcon dir={open ? "left" : "right"} />
        {open && <span>Collapse</span>}
      </button>
    </aside>
  );
}

function NavItem({
  icon,
  label,
  active,
  open,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  open: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`mx-2 w-[calc(100%-1rem)] flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] ${
        active ? "bg-orange-500/10 text-orange-400 font-semibold" : "text-slate-400 hover:bg-slate-800/40"
      }`}
    >
      <span className="shrink-0">{icon}</span>
      {open && <span>{label}</span>}
    </button>
  );
}