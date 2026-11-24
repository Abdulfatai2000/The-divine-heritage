import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartProvider } from '@/lib/cart';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <div className="relative flex min-h-screen flex-col bg-background text-foreground">
        {/* Ambient Classical Heritage Study & Library Site-Wide Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-[0.30] dark:opacity-[0.38] mix-blend-multiply dark:mix-blend-luminosity"
          style={{ backgroundImage: `url('/images/general/heritage-study-bg.jpg')` }}
        />
        {/* Subtle Site-Wide Darkening Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-black/15 via-black/5 to-black/25"
        />
        <Header />
        <main className="relative z-10 flex-1">{children}</main>
        <Footer />
      </div>
    </CartProvider>
  );
}
