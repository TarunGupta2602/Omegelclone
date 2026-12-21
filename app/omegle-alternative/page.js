import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '../../lib/constants';

const pageTitle = 'Omegle Alternative: Free 1-on-1 Video Chat | Barfi';
const pageDescription =
  'Try free random 1-on-1 video chat in your browser without signing up. Barfi is intended for adults 18+; a match depends on another participant being available.';

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: `${SITE_URL}/omegle-alternative`,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${SITE_URL}/omegle-alternative`,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Barfi - Omegle Alternative',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function OmegleAlternativePage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-8">Omegle Alternative: Free Random Video Chat</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-8">
            If you are comparing alternatives to Omegle, check how each service handles matching,
            privacy, age requirements, and ending a conversation. Barfi offers browser-based random
            video chat without an account and is intended for adults 18 and older.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why Choose Barfi as Your Omegle Alternative</h2>
          <p className="text-slate-700 mb-6">
            Barfi was built with simplicity and privacy in mind. Here&apos;s what makes us different:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>No signup required</strong> — Jump straight into video chat without creating an account or providing personal information</li>
            <li><strong>WebRTC</strong> — Audio and video connect directly to the other participant when possible; a peer may see your IP address</li>
            <li><strong>Age confirmation</strong> — Users confirm they are 18 or older; this is not independent age verification</li>
            <li><strong>Works on all devices</strong> — Use Barfi on desktop, tablet, or mobile with any modern browser</li>
            <li><strong>Simple interface</strong> — No complicated features, just click and chat</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How Barfi Works</h2>
          <p className="text-slate-700 mb-6">
            Getting started is easy. Here&apos;s how to begin your random video chat experience:
          </p>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Visit the homepage and confirm you are 18 years or older</li>
            <li>Allow camera and microphone access in your browser when prompted</li>
            <li>Click &quot;Start Chatting&quot; to join the matching queue</li>
            <li>Wait to be paired with another available participant</li>
            <li>Chat as long as you like, or skip to the next person</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Privacy First</h2>
          <p className="text-slate-700 mb-6">
            Barfi does not require an account or profile, so you can begin without submitting a registration form. Browser permissions are still required for video chat, and connection details may be processed to establish a call. Compare those requirements with the privacy policy of any alternative you consider; see the <Link href="/privacy" className="text-pink-600 hover:underline">Barfi Privacy Policy</Link> for its data practices.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Safety Guidelines</h2>
          <p className="text-slate-700 mb-6">
            When switching from another chat service, check its rules and controls before starting. On Barfi, you can leave a match or use Block &amp; Skip for the current peer. That control does not submit a report; email safety@barfi.online to raise a concern. Review the <Link href="/safety" className="text-pink-600 hover:underline">Safety Guidelines</Link> before joining.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">What Makes a Good Omegle Alternative</h2>
          <p className="text-slate-700 mb-6">
            When searching for an Omegle alternative, consider these factors:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>Privacy:</strong> Read how the service handles media and connection data. In peer-to-peer calls, the other participant may be able to see your IP address.</li>
            <li><strong>Simplicity:</strong> Is it easy to use without complicated signup processes? Barfi requires no account.</li>
            <li><strong>Controls:</strong> Check how to leave or block a match.             Barfi&apos;s Block &amp; Skip control is temporary and does not send a report for review.</li>
            <li><strong>Compatibility:</strong> Does it work on your device? Barfi works on desktop and mobile browsers.</li>
            <li><strong>Cost:</strong> Is it free? Barfi is completely free with no hidden fees.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Frequently Asked Questions</h2>
          
          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">What should I compare when choosing an alternative?</summary>
            <p className="mt-2 text-slate-600">
              Compare the current age requirements, privacy policy, permissions, and controls for leaving a match. Features and policies can change, so check each service directly rather than relying on outdated comparisons.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Does Barfi reproduce Omegle&apos;s exact features?</summary>
            <p className="mt-2 text-slate-600">
              No. Barfi offers browser-based random video matching, but it is a separate service with its own interface, rules, and feature set.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Can I choose who I match with?</summary>
            <p className="mt-2 text-slate-600">
              Matches are completely random. This is part of the experience — you never know who you&apos;ll meet next.
              If you don&apos;t click with someone, simply skip to the next person.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">What browsers does Barfi support?</summary>
            <p className="mt-2 text-slate-600">
              Barfi works on all modern browsers that support WebRTC, including Chrome, Firefox, Safari, and Edge. 
              Make sure your browser is up to date for the best experience.
            </p>
          </details>

          <div className="bg-gradient-to-br from-pink-50 to-rose-100 p-8 rounded-lg text-center mt-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Ready to Start Chatting?</h2>
            <p className="text-slate-700 mb-6">
              Barfi runs in your browser without an account.
            </p>
            <Link
              href="/chat"
              className="inline-block px-8 py-4 bg-pink-600 text-white rounded-xl font-semibold hover:bg-pink-700 transition-colors text-lg"
            >
              Start Chatting Now
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
