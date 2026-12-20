import { Outfit, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import AppShell from './components/AppShell';
import AdsterraPopunder from './components/AdsterraPopunder';
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from '../lib/constants';

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  display: 'swap',
  adjustFontFallback: 'Arial',
});

const sourceSerif = Source_Serif_4({
  variable: '--font-source-serif',
  subsets: ['latin'],
  display: 'swap',
  adjustFontFallback: 'Georgia',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#db2777' },
    { media: '(prefers-color-scheme: dark)', color: '#831843' },
  ],
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Barfi — Random Video Chat',
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon-180x180.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${sourceSerif.variable} h-full antialiased`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon-180x180.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--page-bg)] text-slate-900 selection:bg-pink-700 selection:text-white">
        <AdsterraPopunder />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
