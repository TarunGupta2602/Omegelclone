import { SITE_NAME, SITE_URL } from '../../lib/constants';
import Link from 'next/link';

export const metadata = {
  title: 'About Barfi: A Straightforward Random Video Chat',
  description: 'Why Barfi exists, how its browser-based random video chat works, and the limitations to understand before joining.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'About Barfi: A Straightforward Random Video Chat',
    description: 'Why Barfi exists, how its browser-based random video chat works, and the limitations to understand before joining.',
    url: `${SITE_URL}/about`,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Barfi - About Us',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Barfi: A Straightforward Random Video Chat',
    description: 'Why Barfi exists, how its browser-based random video chat works, and the limitations to understand before joining.',
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-8">About Barfi</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-6">
            Barfi is a small, browser-based random video chat service for users 18+ who want to start
            a spontaneous one-to-one conversation without creating a profile. We built the experience
            around a short path from the site to the queue—not around a promise that every visitor
            will find a match. People need to be online at the same time, and their networks must
            connect successfully.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why we built Barfi</h2>
          <p className="text-slate-700 mb-6">
            Online conversations can be easier to begin when there is no profile to polish and no
            account form to complete. Barfi is our attempt at a simple browser-based way for users 18+
            to meet for a live conversation. We want the product description to be as plain as the
            interface: random matching, camera-based calls, and clear expectations about what the
            service can and cannot do.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">What makes Barfi different</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700">
            <li>No account or profile is required to join the random queue.</li>
            <li>Choose a self-reported gender preference; it is not identity-verified.</li>
            <li>Calls use browser-based WebRTC; device and network compatibility vary.</li>
            <li>There is no country, city, language, or interest filter.</li>
            <li>The app does not intentionally record calls, but a participant can record their screen.</li>
            <li>We state limitations openly instead of promising instant matches or anonymity.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How the service works</h2>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700">
            <li>Read the site rules and self-confirm that you are at least 18.</li>
            <li>Allow camera and microphone access in your browser.</li>
            <li>Join the queue and wait for another available participant.</li>
            <li>Talk, use the skip control, or end the call whenever you choose.</li>
            <li>Use Report to open an email draft; the report arrives only if you send it.</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">What Barfi is not</h2>
          <p className="text-slate-700 mb-6">
            Barfi is not a dating service, a verified identity network, or a way to select people by
            location. Gender selections are self-reported, not identity-verified. It does not have a
            country filter, and it cannot guarantee a match, a specific language, or call quality.
            It is not anonymous: a direct WebRTC connection may expose
            your public IP to the other participant, and your camera reveals what you choose to show.
            Barfi&apos;s rules prohibit nudity and sexual content. The service is for users aged 18 and
            older.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Limitations we openly acknowledge</h2>
          <p className="text-slate-700 mb-6">
            The age prompt is self-declaration, not independent age verification. A Report button
            opens an email draft; there is no in-chat moderation queue, and Block &amp; Skip ends
            the current match rather than creating a permanent ban. Matching depends on activity,
            and some restrictive networks cannot establish a direct connection because Barfi does
            not configure a TURN relay. These trade-offs mean the service will not fit everyone.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Privacy and safety</h2>
          <p className="text-slate-700 mb-6">
            The application does not intentionally record or archive calls. This cannot prevent
            another participant from recording their own screen or using another device. Direct
            connections may expose your public IP address. Keep identifying details out of view,
            do not share contact or payment information with strangers, and leave if something feels
            wrong. Read the <Link href="/safety" className="text-pink-600 hover:underline">Safety Guidelines</Link> and
            {' '}<Link href="/privacy" className="text-pink-600 hover:underline">Privacy Policy</Link> before using Barfi.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Contact the team</h2>
          <p className="text-slate-700">
            Questions, feedback, or a concern? Contact us at{' '}
            <a href="mailto:support@barfi.online" className="text-pink-600 hover:underline">
              support@barfi.online
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
