"use client";
import { useEffect, useRef, useState } from "react";
import { UserOption } from "../../admin.type";
import { searchUsers } from "@/lib/api/admin";
import { CloseIcon } from "@/components/dashboard/Icons";

export function UserSearchSelect({
  value,
  onChange,
}: {
  value: UserOption | null;
  onChange: (u: UserOption | null) => void;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<UserOption[]>([]);
  const boxRef = useRef<HTMLDivElement>(null);

  // debounce + search (sirf tab jab kuch type kiya ho)
  useEffect(() => {
    const q = query.trim();
    if (!q) {
      setResults([]);
      return;
    }
    const t = setTimeout(async () => {
      try {
        const res = await searchUsers(q); // name/phone/city/state/pincode pe match
        const list = res?.sellers ?? res?.sellers ?? [];
        setResults(list);
      } catch (e) {
        console.error("User search failed:", e);
        setResults([]);
      }
    }, 350);
    return () => clearTimeout(t);
  }, [query]);

  // bahar click → cards band
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setResults([]);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  // SELECTED → chip input (sirf userName + cross)
  if (value) {
    return (
      <div className="flex items-center justify-between gap-2 h-10 bg-slate-900 border border-slate-800 rounded-lg px-3">
        <span className="text-[13px] text-slate-100 truncate">
          {value.userName ?? value.phoneNumber ?? value.id}
        </span>
        <button
          type="button"
          onClick={() => {
            onChange(null);
            setQuery("");
            setResults([]);
          }}
          className="text-slate-400 hover:text-red-400 shrink-0"
          aria-label="Unselect user"
        >
          <CloseIcon />
        </button>
      </div>
    );
  }

  // cards tabhi jab type kiya ho AUR match mile
  const showCards = query.trim().length > 0 && results.length > 0;

  return (
    <div className="relative" ref={boxRef}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search user by name, phone, city, pincode…"
        className="w-full h-10 bg-slate-900 border border-slate-800 rounded-lg px-3 text-[13px] text-slate-100 placeholder:text-slate-400 outline-none focus:border-orange-500/40 transition"
      />

      {showCards && (
        <div className="absolute z-10 mt-1 w-full max-h-60 overflow-y-auto rounded-lg border border-slate-800 bg-slate-900 shadow-xl">
          {results.map((u) => (
            <button
              type="button"
              key={u.id}
              onClick={() => {
                onChange(u);
                setQuery("");
                setResults([]);
              }}
              className="w-full text-left px-3 py-2.5 hover:bg-slate-800/60 border-b border-slate-800/60 last:border-0 transition"
            >
              <p className="text-[13px] font-medium text-slate-100 truncate">
                {u.userName ?? "—"}
              </p>
              <p className="text-[11px] text-slate-400 truncate">
                {[u.phoneNumber, u.city, u.pinCode].filter(Boolean).join(" · ") || "—"}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}