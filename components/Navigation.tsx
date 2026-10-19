"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "../lib/data";
// import { AD } from "./ui";
import { useEnquiry } from "./Enquirycontext"; // 👈 naya

export function Header() {
  const [mobileNav, setMobileNav] = useState(false);
  const pathname = usePathname();
  const { openEnquiry } = useEnquiry(); // 👈 naya

  return (
    <header style={{ background: "#111827", borderBottom: "1px solid #1e293b", position: "sticky", top: 0, zIndex: 50 }}>
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-3 cursor-pointer shrink-0">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}>
              <span style={{ fontSize: 18, fontWeight: 900, color: "#000" }}>⚙</span>
            </div>
            <div>
              <span style={{ fontSize: 17, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.02em" }}>MetaCalc<span style={{ color: "#f97316" }}>.in</span></span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {ROUTES.filter(r => r.id !== "home").slice(0, 7).map(r => {
              const isActive = pathname === `/${r.path}`;
              return (
                <Link key={r.id} href={`/${r.path}`} className="px-2.5 py-1.5 rounded-md text-xs font-medium"
                  style={{ background: isActive ? "rgba(249,115,22,0.15)" : "transparent", color: isActive ? "#f97316" : "#64748b" }}>
                  {r.icon} {r.label}
                </Link>
              );
            })}
            <Link href="/saved" className="px-2.5 py-1.5 rounded-md text-xs font-medium"
              style={{ background: pathname === "/saved" ? "rgba(249,115,22,0.15)" : "transparent", color: pathname === "/saved" ? "#f97316" : "#64748b" }}>
              📌 Saved
            </Link>
          </nav>

          {/* right cluster: Get Quotes CTA (always visible) + mobile hamburger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => openEnquiry()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-white whitespace-nowrap"
              style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}
            >
              📦 Get Quotes
            </button>

            <button onClick={() => setMobileNav(!mobileNav)} aria-label={mobileNav ? "Close menu" : "Open menu"} aria-expanded={mobileNav}
              className="lg:hidden px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 text-slate-400">
              {mobileNav ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {mobileNav && (
          <div className="lg:hidden mt-3 pt-3 grid grid-cols-3 gap-2 border-t border-slate-800">
            {ROUTES.filter(r => r.id !== "home").map(r => {
              const isActive = pathname === `/${r.path}`;
              return (
                <Link key={r.id} href={`/${r.path}`} onClick={() => setMobileNav(false)} className="px-2 py-2 rounded-lg text-xs border border-slate-800"
                  style={{ background: isActive ? "rgba(249,115,22,0.15)" : "#0a0f1a", color: isActive ? "#f97316" : "#94a3b8" }}>
                  {r.icon} {r.label}
                </Link>
              );
            })}
            <Link onClick={() => setMobileNav(false)} href="/saved" className="px-2 py-2 rounded-lg text-xs border border-slate-800"
              style={{ background: pathname === "/saved" ? "rgba(249,115,22,0.15)" : "#0a0f1a", color: pathname === "/saved" ? "#f97316" : "#94a3b8" }}>
              📌 Saved
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="lg:w-72 flex-shrink-0">
      <div className="lg:sticky lg:top-20">
        {/* <AD position="Sidebar Top" size="sidebar" /> */}
        <div className="mt-4 rounded-xl p-4" style={{ background: "#111827", border: "1px solid #1e293b" }}>
          <p style={{ color: "#f97316", fontWeight: 700, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>All Calculators</p>
          {ROUTES.filter(r => r.id !== "home").map(r => {
            const isActive = pathname === `/${r.path}`;
            return (
              <Link key={r.id} href={`/${r.path}`} className="flex items-center gap-2 py-2 border-b border-slate-800"
                style={{ color: isActive ? "#f97316" : "#94a3b8", fontWeight: isActive ? 700 : 400, fontSize: 12 }}>
                <span>{r.icon}</span><span>{r.label}</span>
              </Link>
            );
          })}
        </div>
        <div className="mt-4 rounded-xl p-4 bg-gray-900 border border-slate-800">
          <p className="text-orange-500 font-bold text-[11px] uppercase tracking-wider mb-2">Popular Searches</p>
          <div className="flex flex-wrap gap-2">
            {([
              ["MS Pipe Weight", "/ms-pipe-weight-chart"],
              ["SS 304 Sheet", "/plate-weight-calculator"],
              ["16mm TMT Bar", "/tmt-bar-weight-calculator"],
              ["Chequered Plate", "/plate-weight-calculator"],
              ["GI Pipe Weight", "/pipe-weight-calculator"],
              ["ISMB 200", "/beam-weight-calculator"],
              ["ISMC 150 Weight", "/channel-weight-calculator"],
              ["M16 Bolt", "/bolt-weight-calculator"],
            ] as const).map(([t, href]) => (
              <Link key={t} href={href} className="px-2 py-1 rounded-full bg-slate-900 text-slate-500 text-[10px] border border-slate-800 hover:text-orange-400 hover:border-orange-500">{t}</Link>
            ))}
          </div>
        </div>
        {/* <AD position="Sidebar Bottom" size="sidebar" /> */}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-8 bg-[#060a12] border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div>
            <p className="text-orange-500 font-bold text-[11px] uppercase mb-2">Calculators</p>
            {ROUTES.filter(r => !["home", "density", "is808", "pipechart"].includes(r.id)).map(r => (
              <Link key={r.id} href={`/${r.path}`} className="block text-slate-500 text-[11px] mb-1.5 hover:text-slate-300">{r.label}</Link>
            ))}
          </div>
          <div>
            <p className="text-orange-500 font-bold text-[11px] uppercase mb-2">Resources</p>
            <Link href="/metal-density-chart" className="block text-slate-500 text-[11px] mb-1.5 hover:text-slate-300">Metal Density Chart</Link>
            <Link href="/ms-pipe-weight-chart" className="block text-slate-500 text-[11px] mb-1.5 hover:text-slate-300">MS Pipe Weight Chart (IS 1239)</Link>
            <Link href="/is-808-steel-table" className="block text-slate-500 text-[11px] mb-1.5 hover:text-slate-300">IS 808 Section Table</Link>
            <Link href="/bolt-weight-calculator" className="block text-slate-500 text-[11px] mb-1.5 hover:text-slate-300">Bolt Weight Table</Link>
            <Link href="/saved" className="block text-slate-500 text-[11px] mb-1.5 hover:text-slate-300">Saved Calculations</Link>
          </div>
          <div>
            <p className="text-orange-500 font-bold text-[11px] uppercase mb-2">Company</p>
            <Link href="/about-us" className="block text-slate-500 text-[11px] mb-1.5 hover:text-slate-300">About Us</Link>
            <Link href="/contact" className="block text-slate-500 text-[11px] mb-1.5 hover:text-slate-300">Contact</Link>
            <Link href="/post-requirement" className="block text-slate-500 text-[11px] mb-1.5 hover:text-slate-300">Post a Requirement</Link>
            <Link href="/privacy-policy" className="block text-slate-500 text-[11px] mb-1.5 hover:text-slate-300">Privacy Policy</Link>
            <Link href="/disclaimer" className="block text-slate-500 text-[11px] mb-1.5 hover:text-slate-300">Disclaimer</Link>
             <Link href="/refund-policy" className="block text-slate-500 text-[11px] mb-1.5 hover:text-slate-300">Return & Refund policy</Link>
          </div>
          <div>
            <p className="text-orange-500 font-bold text-[11px] uppercase mb-2">For Sellers</p>
            <Link href="/sell" className="block text-slate-500 text-[11px] mb-1.5 hover:text-slate-300">Sell on MetaCalc</Link>
            <Link href="/signup" className="block text-slate-500 text-[11px] mb-1.5 hover:text-slate-300">Register as Seller</Link>
            <Link href="/signin" className="block text-slate-500 text-[11px] mb-1.5 hover:text-slate-300">Seller Login</Link>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-4 text-center">
          <p className="text-slate-500 text-[11px]">© {new Date().getFullYear()} MetaCalc.in — Free Online Metal Weight Calculator for Engineers & Fabricators</p>
          <p className="text-slate-600 text-[10px] mt-1">Weights are theoretical (nominal dimensions × density) and prices are indicative. For estimation only — verify critical values against the applicable standard or mill certificate.</p>
        </div>
      </div>
    </footer>
  );
}