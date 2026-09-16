import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Header, Sidebar, Footer } from '@/components/Navigation';
import { AD } from '@/components/ui';
import { PWAInstallBanner, PWARegister } from '@/components/component/PWAComponents';
import './globals.css';

const SITE_URL = 'https://metacalc.in';
const GA_ID = 'G-H6RB62S5CT';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Metal Weight Calculator Online — Free Tool for Pipes, Plates, Bars | MetaCalc.in',
  description:
    'Free online metal weight calculator for pipes, plates, round bars, angles, bolts, channels and beams. 14 materials, IS 808 / IS 1239 / IS 1786 reference weights.',
  applicationName: 'MetaCalc.in',
  manifest: '/manifest.json',
  verification: { google: '2Sy_7C9wVM3EXKw1qZg-NaCILet-BTKu_CDzHbAiLxs' },
  appleWebApp: { capable: true, title: 'MetaCalc', statusBarStyle: 'black-translucent' },
  icons: { 
  icon: '/icon.svg', // Yeh tab mein SVG icon dikhayega
  apple: '/icons/icon-192.png' 
},
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'MetaCalc.in',
    url: SITE_URL,
  },
  twitter: { card: 'summary_large_image' },
  // FIX: no `alternates.canonical` here. A canonical set in the root layout is
  // inherited by every page that doesn't override it, which tells Google that
  // all calculator pages are duplicates of the homepage. Set it per page instead
  // (see app/page.tsx and the calculator pages' generateMetadata).
};

export const viewport: Viewport = {
  themeColor: '#f97316',
};

// ── JSON-LD: Organization + WebSite ──
// (SearchAction removed: Google retired the sitelinks search box, and the
//  IS 808 page did not read the ?q= parameter anyway.)
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'MetaCalc.in',
      url: SITE_URL,
      logo: `${SITE_URL}/icons/icon-192.png`,
      email: 'supportmetacalc@gmail.com',
      description: 'Free online metal weight calculators for the Indian construction and fabrication industry',
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'MetaCalc.in',
      url: SITE_URL,
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body style={{ background: '#0a0f1a', minHeight: '100vh', color: '#e2e8f0', fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <Header />
        <div className="max-w-6xl mx-auto px-4 mt-3">
          <AD position="Header Leaderboard" size="leaderboard" />
        </div>
        <main className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row gap-5">
            <div className="flex-1 min-w-0">{children}</div>
            <Sidebar />
          </div>
        </main>
        <Footer />

        <PWARegister />
        <PWAInstallBanner />

        {/* Google Analytics */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}