import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SITE_CONFIG } from '@/lib/constants';
import { fontSerif, fontSans, fontReading } from '@/styles/fonts';
import { GlobalScrollReveal } from '@/components/ui/GlobalScrollReveal';

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  ),
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  authors: [{ name: SITE_CONFIG.author }],
  keywords: [
    'The Divine Heritage',
    'Mr Emmanuel',
    'Books',
    'Leadership',
    'Ministry',
    'Mentorship',
    'Store',
    'Publications',
    'Creative Portfolio',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    title: `${SITE_CONFIG.name} — Books, Work & Ideas of Mr Emmanuel`,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
  },
};

export const viewport: Viewport = {
  themeColor: '#0B1321',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontSerif.variable} ${fontSans.variable} ${fontReading.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased flex flex-col">
        <GlobalScrollReveal />
        {children}
      </body>
    </html>
  );
}
