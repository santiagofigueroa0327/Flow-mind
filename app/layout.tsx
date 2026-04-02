import type { Metadata, Viewport } from 'next';
import GsapProvider from '@/components/layout/GsapProvider';
import Sidebar from '@/components/layout/Sidebar';
import BottomNav from '@/components/layout/BottomNav';
import Header from '@/components/layout/Header';
import './globals.css';

export const metadata: Metadata = {
  title: 'FlowMind',
  description: 'Your second operating memory. Capture, classify, and route your thoughts.',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#080B10',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=IBM+Plex+Mono:wght@400;500;600&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-flow-base text-flow-text min-h-screen">
        <GsapProvider>
          <div className="mesh-gradient" aria-hidden="true" />
          <Sidebar />
          <Header />
          <main className="md:ml-64 pt-14 md:pt-0 pb-20 md:pb-0 min-h-screen">
            {children}
          </main>
          <BottomNav />
        </GsapProvider>
      </body>
    </html>
  );
}
