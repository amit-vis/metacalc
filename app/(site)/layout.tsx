import { Header, Sidebar, Footer } from '@/components/Navigation';
// import { AD } from '@/components/ui';
import { PWAInstallBanner } from '@/components/component/PWAComponents';
import FloatingQuoteButton from '@/components/modal/FloatingQuoteButton';
import { EnquiryProvider } from '@/components/Enquirycontext';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
    <EnquiryProvider>
      <Header />
      <div className="max-w-6xl mx-auto px-4 mt-3">
        {/* <AD position="Header Leaderboard" size="leaderboard" /> */}
      </div>
      <main className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex flex-col lg:flex-row gap-5">
          <div className="flex-1 min-w-0">{children}</div>
          <Sidebar />
        </div>
      </main>
      <Footer />
      <PWAInstallBanner />
      {/* <FloatingQuoteButton /> */}
      </EnquiryProvider> 
    </>
  );
}