import { Footer } from '@/components/Navigation';

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
      <Footer />
    </>
  );
}