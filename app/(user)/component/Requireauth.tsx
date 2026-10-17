"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { initAuth } from "@/lib/api/axios";
import { homeRouteFor, type AuthUser } from "@/lib/auth/store";

type Props = {
  role?: "user" | "admin"; // admin layout me role="admin" use karna
  children: ReactNode;
};

const USER_SIGNIN = "/signin";
const ADMIN_SIGNIN = "/admin/signin";

export default function RequireAuth({ role = "user", children }: Props) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    let active = true;

    initAuth().then((u) => {
      if (!active) return;

      // 1. Logged out → us area ka sahi signin
      if (!u) {
        router.replace(role === "admin" ? ADMIN_SIGNIN : USER_SIGNIN);
        return;
      }

      // 2. Galat role → apne ghar bhej do
      //    admin area me non-admin  → /dashboard
      //    user area me admin       → /admin/dashboard
      const roleOk = role === "admin" ? u.isAdmin : !u.isAdmin;
      if (!roleOk) {
        router.replace(homeRouteFor(u));
        return;
      }

      // 3. Sahi role → andar jाne do
      setUser(u);
    });

    return () => {
      active = false;
    };
  }, [router, role]);

  // jab tak confirm nahi hota (ya redirect ho raha hai) — protected content
  // render NAHI hoga, to koi flash nahi
  if (!user) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950">
        <p role="status" className="text-[14px] text-slate-400">
          Loading your account…
        </p>
      </div>
    );
  }

  return <>{children}</>;
}