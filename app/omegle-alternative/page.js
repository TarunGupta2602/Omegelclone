import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '../../lib/constants';

export const metadata = {
  title: 'Omegle Alternative - Free Random Video Chat | Barfi',
  description: 'Looking for an Omegle alternative? Barfi offers free random video chat with strangers. No signup required, instant connections, and adult-only environment.',
  alternates: {
    canonical: `${SITE_URL}/omegle-alternative`,
  },
  openGraph: {
    title: 'Omegle Alternative - Free Random Video Chat | Barfi',
    description: 'Looking for an Omegle alternative? Barfi offers free random video chat with strangers. No signup required, instant connections, and adult-only environment.',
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
    title: 'Omegle Alternative - Free Random Video Chat | Barfi',
    description: 'Looking for an Omegle alternative? Barfi offers free random video chat with strangers. No signup required, instant connections, and adult-only environment.',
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
            If you're looking for an Omegle alternative, Barfi is here to help. We offer free random video chat 
            with strangers from around the world. No signup required, instant connections, and a straightforward 
            experience designed for adults 18+.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why Choose Barfi as Your Omegle Alternative</h2>
          <p className="text-slate-700 mb-6">
            Barfi was built with simplicity and privacy in mind. Here's what makes us different:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>No signup required</strong> — Jump straight into video chat without creating an account or providing personal information</li>
            <li><strong>Peer-to-peer technology</strong> — Your video connects directly to other users when possible, meaning we don't store your conversations</li>
            <li><strong>Adult-only environment</strong> — Strictly 18+ to ensure a mature user base</li>
            <li><strong>Works on all devices</strong> — Use Barfi on desktop, tablet, or mobile with any modern browser</li>
            <li><strong>Simple interface</strong> — No complicated features, just click and chat</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How Barfi Works</h2>
          <p className="text-slate-700 mb-6">
            Getting started is easy. Here's how to begin your random video chat experience:
          </p>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Visit the homepage and confirm you are 18 years or older</li>
            <li>Allow camera and microphone access in your browser when prompted</li>
            <li>Click "Start Chatting" to join the matching queue</li>
            <li>Get paired with a random stranger instantly</li>
            <li>Chat as long as you like, or skip to the next person</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Privacy First</h2>
          <p className="text-slate-700 mb-6">
            Barfi does not require an account or profile, so you can begin without submitting a registration form. Browser permissions are still required for video chat, and connection details may be processed to establish a call. Compare those requirements with the privacy policy of any alternative you consider; see the <Link href="/privacy" className="text-pink-600 hover:underline">Barfi Privacy Policy</Link> for its data practices.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Safety Guidelines</h2>
          <p className="text-slate-700 mb-6">
            When switching from an older chat service, check the replacement's rules and available controls before starting a conversation. On Barfi, the age gate, report control, and option to leave a match are available as part of the chat experience. Review the current <Link href="/safety" className="text-pink-600 hover:underline">Safety Guidelines</Link> before joining so you know how to respond if a conversation crosses a boundary.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">What Makes a Good Omegle Alternative</h2>
          <p className="text-slate-700 mb-6">
            When searching for an Omegle alternative, consider these factors:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>Privacy:</strong> Does the platform record or store your video? Barfi does not.</li>
            <li><strong>Simplicity:</strong> Is it easy to use without complicated signup processes? Barfi requires no account.</li>
            <li><strong>Safety:</strong> Are there clear rules and reporting mechanisms? Barfi has strict guidelines and a report feature.</li>
            <li><strong>Compatibility:</strong> Does it work on your device? Barfi works on desktop and mobile browsers.</li>
            <li><strong>Cost:</strong> Is it free? Barfi is completely free with no hidden fees.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Frequently Asked Questions</h2>
          
          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">What should I compare when choosing an alternative?</summary>
            <p className="mt-2 text-slate-600">
              Compare the current age rules, moderation and report tools, required permissions, privacy policy, and whether the service works in your browser. Features and policies can change, so check each platform directly rather than relying on an old comparison.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Does Barfi reproduce Omegle's exact features?</summary>
            <p className="mt-2 text-slate-600">
              No. Barfi offers browser-based random video matching, but it is a separate service with its own interface, rules, and feature set.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Can I choose who I match with?</summary>
            <p className="mt-2 text-slate-600">
              Matches are completely random. This is part of the experience — you never know who you'll meet next. 
              If you don't click with someone, simply skip to the next person.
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
              Join thousands of people using Barfi as their Omegle alternative. It only takes a click.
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
