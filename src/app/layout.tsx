import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import AgeVerification from '@/components/AgeVerification';

export const metadata: Metadata = {
  title: 'Joylix — Free Social Casino Games & Entertainment',
  description: 'Joylix.games is your go-to destination for free casino-style entertainment. Spin slots, play blackjack, poker, bingo and casual games — all with virtual currency, zero real-money stakes. 18+.',
  metadataBase: new URL('https://joylix.games'),
  openGraph: {
    title: 'Joylix — Free Social Casino Games & Entertainment',
    description: 'Discover free entertainment at Joylix.games. Enjoy slots, card games, bingo and more with virtual currency only. No deposits, no risk.',
    url: 'https://joylix.games',
    siteName: 'Joylix',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Joylix — Free Social Casino Games & Entertainment',
    description: 'Play free casino games at Joylix.games — slots, poker, blackjack, bingo. Virtual currency only, no real gambling. 18+.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/logo.png', type: 'image/png' },
    ],
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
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
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <AgeVerification />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
