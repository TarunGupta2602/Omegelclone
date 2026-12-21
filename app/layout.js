import { Outfit, Source_Serif_4 } from 'next/font/google';
import './globals.css';
import AppShell from './components/AppShell';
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
  openGraph: {
    siteName: SITE_NAME,
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Barfi',
      },
    ],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon-180x180.png',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/android-chrome-512x512.png`,
      },
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'support@barfi.online',
        contactType: 'customer service',
        availableLanguage: ['English', 'Hindi', 'German'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: ['en', 'hi', 'de'],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${outfit.variable} ${sourceSerif.variable} h-full antialiased`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon-180x180.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(()=>{const p=location.pathname;document.documentElement.lang=p==='/hi'||p.startsWith('/hi/')?'hi':p==='/de'||p.startsWith('/de/')?'de':'en';})();",
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--page-bg)] text-slate-900 selection:bg-pink-700 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
