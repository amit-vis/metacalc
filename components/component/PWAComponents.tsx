"use client";
import { useEffect, useState } from "react";

// ── Register Service Worker ──
export function PWARegister() {
  useEffect(() => {
    // Register only in production — a service worker in dev caches stale pages.
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch((err) => {
      console.warn("SW registration failed:", err);
    });
  }, []);

  return null; // no UI — just registers on mount
}

// ── Install Prompt Banner ──
export function PWAInstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Check if already dismissed this session
    let wasDismissed = false;
    try { wasDismissed = !!sessionStorage.getItem("pwa_dismissed"); } catch { /* storage blocked */ }
    if (wasDismissed) setDismissed(true);

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      if (!wasDismissed) setShowBanner(true);
    };

    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const result = await deferredPrompt.userChoice;
    if (result.outcome === "accepted") {
      setShowBanner(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowBanner(false);
    setDismissed(true);
    try { sessionStorage.setItem("pwa_dismissed", "1"); } catch { /* ignore */ }
  };

  if (!showBanner || dismissed) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 px-4 py-3 flex items-center justify-between"
      style={{
        background: "linear-gradient(135deg, #1a0f00, #0f172a)",
        borderTop: "1.5px solid #f97316",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.5)",
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}
        >
          <span style={{ fontSize: 20 }}>⚙</span>
        </div>
        <div>
          <p style={{ color: "#f1f5f9", fontSize: 13, fontWeight: 700 }}>
            Install MetaCalc
          </p>
          <p style={{ color: "#64748b", fontSize: 11 }}>
            Quick access from your home screen • No app store needed
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handleInstall}
          className="px-4 py-2 rounded-lg text-[12px] font-bold"
          style={{ background: "#f97316", color: "#000" }}
        >
          Install
        </button>
        <button
          onClick={handleDismiss}
          aria-label="Dismiss install banner"
          className="px-2 py-2 text-[16px]"
          style={{ color: "#475569" }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}