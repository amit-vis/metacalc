"use client";
import React, { useState, useRef, useEffect } from "react";

export type OptionGroup = { group: string; items: string[] };
type Options = string[] | OptionGroup[];

interface Props {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  options: Options;
  placeholder?: string;
  error?: boolean;
  errorMessage?: string;
}

const isGrouped = (o: Options): o is OptionGroup[] =>
  o.length > 0 && typeof o[0] === "object";

export default function SearchableSelect({
  label, value, onChange, options, placeholder = "Select...", error, errorMessage,
}: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false); setQuery("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const q = query.toLowerCase();

  // normalise to groups (flat list → single unnamed group)
  const groups: OptionGroup[] = isGrouped(options)
    ? options
    : [{ group: "", items: options as string[] }];

  const filteredGroups = groups
    .map(g => ({ group: g.group, items: g.items.filter(i => i.toLowerCase().includes(q)) }))
    .filter(g => g.items.length > 0);

  const hasResults = filteredGroups.length > 0;

  return (
    <div ref={ref} className="relative">
      {label && <label className="block text-slate-400 text-[12px] mb-1">{label}</label>}

      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg bg-gray-900 border text-left text-[13px] transition
          ${error ? "border-red-500/60" : "border-slate-700 hover:border-slate-600"}
          ${value ? "text-slate-100" : "text-slate-400"}`}
      >
        <span className="truncate">{value || placeholder}</span>
        <svg className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
        </svg>
      </button>

      {open && (
        <div className="absolute z-50 mt-1 w-full rounded-lg bg-gray-900 border border-slate-700 shadow-xl shadow-black/40 overflow-hidden">
          <div className="p-2 border-b border-slate-800">
            <input
              autoFocus value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search product..."
              className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-100 text-[13px] outline-none focus:border-orange-500/60 placeholder:text-slate-400"
            />
          </div>

          <div className="max-h-64 overflow-y-auto">
            {!hasResults ? (
              <div className="px-3 py-3 text-slate-400 text-[12px] text-center">No match found</div>
            ) : (
              filteredGroups.map(g => (
                <div key={g.group || "flat"}>
                  {g.group && (
                    <div className="sticky top-0 px-3 py-1.5 bg-slate-950/95 backdrop-blur text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800/60">
                      {g.group}
                    </div>
                  )}
                  {g.items.map(opt => (
                    <button
                      type="button" key={opt}
                      onClick={() => { onChange(opt); setOpen(false); setQuery(""); }}
                      className={`w-full text-left px-3 py-2 text-[13px] transition
                        ${opt === value ? "bg-orange-500/10 text-orange-400" : "text-slate-300 hover:bg-slate-800"}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {error && errorMessage && <p className="text-red-400 text-[13px] mt-1">{errorMessage}</p>}
    </div>
  );
}