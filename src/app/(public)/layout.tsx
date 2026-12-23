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
        <Header />
        <main className="relative flex-1">{children}</main>
        <Footer />
      </div>
    </CartProvider>
  );
}
