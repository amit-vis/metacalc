import type { Metadata } from 'next';
import { Header, Sidebar, Footer } from '@/components/Navigation';
import { AD } from '@/components/ui';
import './globals.css'; // Ensure you have tailwind configured here

export const metadata: Metadata = {
  title: 'Metal Weight Calculator Online — Free Tool for Pipes, Plates, Bars | MetalCalc.in',
  description: 'Free online metal weight calculator for pipes, plates, round bars, angles, bolts, channels and beams.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ background: "#0a0f1a", minHeight: "100vh", color: "#e2e8f0", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" }}>
        <Header />
        <div className="max-w-6xl mx-auto px-4 mt-3">
          <AD position="Header Leaderboard" size="leaderboard" />
        </div>
        <main className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row gap-5">
            <div className="flex-1 min-w-0">
              {children}
            </div>
            <Sidebar />
          </div>
        </main>
        <Footer />
      </body>
    </html>
  );
}