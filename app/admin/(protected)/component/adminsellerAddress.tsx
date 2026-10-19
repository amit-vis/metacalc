"use client"
import { useEffect, useState } from "react";
import { AddressOption } from "../../admin.type";
import { getUserAddresses } from "@/lib/api/admin";

export function AddressSelect({
  userId,
  value,
  onChange,
}: {
  userId: string;
  value: string | null;
  onChange: (id: string | null) => void;
}) {
  const [addresses, setAddresses] = useState<AddressOption[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const res = await getUserAddresses(userId);
        const list: AddressOption[] = res?.addresses ?? res?.addresses ?? [];
        if (!cancelled) setAddresses(list);
      } catch (e) {
        console.error("Address fetch failed:", e);
        if (!cancelled) setAddresses([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  useEffect(() => {
  if (!loading && value && !addresses.some((a) => a.id === value)) {
    onChange(null); // stale address tha, clear kar do
  }
}, [loading, addresses, value, onChange]);

  if (loading) {
    return (
      <div className="h-10 flex items-center px-3 text-[12px] text-slate-400 bg-slate-900 border border-slate-800 rounded-lg">
        Loading addresses…
      </div>
    );
  }

  if (addresses.length === 0) {
    return (
      <div className="h-10 flex items-center px-3 text-[12px] text-amber-400/80 bg-slate-900 border border-slate-800 rounded-lg">
        Is user ke koi address nahi hai.
      </div>
    );
  }

  return (
    <select
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value || null)}
      className="w-full h-10 bg-slate-900 border border-slate-800 rounded-lg px-3 text-[13px] text-slate-100 outline-none focus:border-orange-500/40 transition cursor-pointer"
    >
      <option value="">Select an address…</option>
      {addresses.map((a) => (
        <option key={a.id} value={a.id}>
          {[a.address, a.city, a.state, a.pinCode].filter(Boolean).join(", ")}
        </option>
      ))}
    </select>
  );
}