import type { Metadata } from 'next';
import { Header, Sidebar, Footer } from '@/components/Navigation';
import { AD } from '@/components/ui';
import './globals.css';
import Script from 'next/script'
import { PWAInstallBanner, PWARegister } from '@/components/component/PWAComponents';

export const metadata: Metadata = {
  title: 'Metal Weight Calculator Online — Free Tool for Pipes, Plates, Bars | MetaCalc',
  description: 'Free online metal weight calculator for pipes, plates, round bars, angles, bolts, channels and beams. Supports 14 materials with IS 808 standard weights.',
  // ── NEW: Better default meta ──
  metadataBase: new URL('https://metacalc.in'), // ⚠️ CONFIRM DOMAIN
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'MetalCalc',
  },
  alternates: {
    canonical: '/',
  },
};

// ── JSON-LD: Organization + WebSite schema ──
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "MetaCalc",
  "url": "https://metacalc.in",
  "description": "Free online metal weight calculators for Indian construction and fabrication industry",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "MetaCalc",
  "url": "https://metacalc.in",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://metacalc.in/is-808-steel-table?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="2Sy_7C9wVM3EXKw1qZg-NaCILet-BTKu_CDzHbAiLxs" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#f97316" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />

        {/* ── JSON-LD Schemas ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />

        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=G-H6RB62S5CT`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-H6RB62S5CT');
            `,
          }}
        />
      </head>
      <body style={{ background: "#0a0f1a", minHeight: "100vh", color: "#e2e8f0", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" }}>
        <Header />
        <div className="max-w-6xl mx-auto px-4 mt-3">
          <AD position="Header Leaderboard" size="leaderboard" />
        </div>
        <main className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row gap-5">
            <div className="flex-1 min-w-0">
              {children}
              <PWARegister />
              <PWAInstallBanner />
            </div>
            <Sidebar />
          </div>
        </main>
        <Footer />
      </body>
    </html>
  );
}