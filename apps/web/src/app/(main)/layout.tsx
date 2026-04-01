import { Header } from '@/components/(main)/layout/Header';
import { Footer } from '@/components/(main)/layout/Footer';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-white">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-white" />
      <Header />
      <main className="relative z-0">{children}</main>
      <Footer />
    </div>
  );
}
