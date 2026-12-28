import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '../../lib/constants';
import RelatedLinks from '../components/RelatedLinks';
import LandingPageDetails from '../components/LandingPageDetails';

export const metadata = {
  title: 'Omegle Alternative: Free Random Video Chat | Barfi',
  description: 'Compare what matters in an Omegle alternative: age rules, privacy, reporting, matching, and network limits. Barfi is free to try, no account required, 18+.',
  alternates: {
    canonical: `${SITE_URL}/omegle-alternative`,
  },
  openGraph: {
    title: 'Omegle Alternative: Free Random Video Chat | Barfi',
    description: 'Compare what matters in an Omegle alternative: age rules, privacy, reporting, matching, and network limits. Barfi is free to try, no account required, 18+.',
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
    title: 'Omegle Alternative: Free Random Video Chat | Barfi',
    description: 'Compare what matters in an Omegle alternative: age rules, privacy, reporting, matching, and network limits. Barfi is free to try, no account required, 18+.',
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
            If you are comparing Omegle alternatives, Barfi is one browser-based option for random
            video chat. No account is required. Matches may be local or international, but Barfi
            does not offer a location filter or guarantee who is online. It is for users 18+; age
            is self-declared.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why Choose Barfi as Your Omegle Alternative</h2>
          <p className="text-slate-700 mb-6">
            Barfi offers a simple browser-based random queue. Review its limitations before joining:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>No signup required</strong> — Join without creating an account or profile</li>
            <li><strong>WebRTC calls</strong> — The app does not intentionally record calls, but peers may record their screens and direct calls may expose your IP</li>
            <li><strong>18+ intended</strong> — Age is self-declared and is not independently verified</li>
            <li><strong>Browser support</strong> — Device and network compatibility vary</li>
            <li><strong>Simple interface</strong> — No complicated features, just click and chat</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How Barfi Works</h2>
          <p className="text-slate-700 mb-6">
            Getting started is easy. Here&apos;s how to begin:
          </p>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Visit the homepage and confirm you are 18 years or older</li>
            <li>Allow camera and microphone access in your browser when prompted</li>
            <li>Click &quot;Start Matching&quot; to join the queue</li>
            <li>Wait for an available participant; matching may take time</li>
            <li>Chat as long as you like, or skip to the next person</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Privacy First</h2>
          <p className="text-slate-700 mb-6">
            Barfi does not require an account or profile, so you can begin without submitting a registration form. Browser permissions are still required for video chat, and connection details may be processed to establish a call. Compare those requirements with the privacy policy of any alternative you consider; see the <Link href="/privacy" className="text-pink-600 hover:underline">Barfi Privacy Policy</Link> for its data practices.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Safety Guidelines</h2>
          <p className="text-slate-700 mb-6">
            When switching from an older chat service, check the replacement&apos;s rules and available controls before starting. On Barfi, age is self-declared, Report opens an email draft, and Block &amp; Skip ends the current match. Review the current <Link href="/safety" className="text-pink-600 hover:underline">Safety Guidelines</Link> before joining.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">What Makes a Good Omegle Alternative</h2>
          <p className="text-slate-700 mb-6">
            When searching for an Omegle alternative, consider these factors:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>Privacy:</strong> Barfi does not intentionally record calls, but participants may record their screens and direct calls may expose IP details.</li>
            <li><strong>Simplicity:</strong> Is it easy to use without complicated signup processes? Barfi requires no account.</li>
            <li><strong>Safety:</strong> Read the rules and check what controls do. Barfi can open an email draft for a report and can end a match; it does not offer an in-chat moderation queue.</li>
            <li><strong>Compatibility:</strong> Device and network support vary; direct WebRTC calls may fail on restrictive networks.</li>
            <li><strong>Cost:</strong> Barfi is free to use with no subscription or premium tiers. Optional sponsored links may appear.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Frequently Asked Questions</h2>
          
          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">What should I compare when choosing an alternative?</summary>
            <p className="mt-2 text-slate-600">
              Compare the current age rules, moderation and report tools, required permissions, privacy policy, and whether the service works in your browser. Features and policies can change, so check each platform directly rather than relying on an old comparison.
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
              You can select a self-reported gender preference, but both users must be compatible.
              You cannot select a specific person, and identities are not verified.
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
              Matching depends on other participants being online and available.
            </p>
            <Link
              href="/chat"
              className="inline-block px-8 py-4 bg-pink-600 text-white rounded-xl font-semibold hover:bg-pink-700 transition-colors text-lg"
            >
              Start Chatting Now
            </Link>
          </div>

          <LandingPageDetails page="omegle" />
          <RelatedLinks
            links={[
              { href: '/random-video-chat', label: 'Random video chat' },
              { href: '/free-video-chat-with-strangers', label: 'Free video chat with strangers' },
              { href: '/safety', label: 'Safety guidelines' },
            ]}
          />
        </div>
      </div>
    </main>
  );
}
