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
            We take your privacy seriously. Unlike some platforms that log conversations or require personal data, 
            Barfi uses WebRTC peer-to-peer technology. This means your video and audio streams connect directly 
            to other users when possible. We do not record or store video conversations on our servers.
          </p>
          <p className="text-slate-700 mb-6">
            Your IP address is used only for connection routing and is never shared with other users. We don't 
            require you to create an account, so there's no profile data to protect. Just confirm your age and start chatting.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Safety Guidelines</h2>
          <p className="text-slate-700 mb-6">
            While random video chat can be fun, it's important to stay safe. Here are some tips:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Never share personal information like your full name, address, or phone number</li>
            <li>Use a neutral background to avoid revealing your location</li>
            <li>End the conversation immediately if you feel uncomfortable</li>
            <li>Report users who violate our guidelines using the report button</li>
            <li>Remember that you can skip to the next person at any time</li>
          </ul>
          <p className="text-slate-700 mb-6">
            For detailed safety information, visit our <Link href="/safety" className="text-pink-600 hover:underline">Safety Guidelines</Link> page.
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
            <summary className="font-semibold text-slate-900 cursor-pointer">Is Barfi really free?</summary>
            <p className="mt-2 text-slate-600">
              Yes, Barfi is completely free. There are no subscription fees, no premium tiers, and no hidden charges.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Do I need to download anything?</summary>
            <p className="mt-2 text-slate-600">
              No downloads required. Barfi runs entirely in your web browser. Just visit the site and start chatting.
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
