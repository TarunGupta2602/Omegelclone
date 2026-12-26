import { SITE_NAME, SITE_URL } from '../../lib/constants';
import Link from 'next/link';
import RelatedLinks from '../components/RelatedLinks';

const pageTitle = `Adult Video Chat (18+) - Random Calls | ${SITE_NAME}`;
const pageDescription =
  'Random video chat for adults 18+. Age is self-declared; sexual content is prohibited. Match availability and connection quality vary.';

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: `${SITE_URL}/adult-video-chat`,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${SITE_URL}/adult-video-chat`,
    siteName: SITE_NAME,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function AdultVideoChatPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-6">Adult Video Chat</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-8">
            Barfi is a random video chat service intended for users aged 18 and older. Age is
            self-declared and is not independently verified. Nudity and sexual content are not allowed.
            Matches are random and availability varies.
            No signup required - self-confirm that you are 18+ and join the queue.
          </p>

          <div className="bg-rose-50 border-l-4 border-rose-500 p-4 mb-8">
            <p className="text-rose-800 font-medium">
              ⚠️ Intended for adults 18+ only. The age prompt is self-declaration, not verification.
            </p>
          </div>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why Choose Barfi for Adult Video Chat?</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>Adults 18+ intended</strong> - Age is self-confirmed and not independently verified</li>
            <li><strong>No Signup</strong> - Start chatting without registration</li>
            <li><strong>Free to use</strong> - No subscription or paid tier; optional sponsored links may appear</li>
            <li><strong>WebRTC calls</strong> - The app does not intentionally record calls; peers may record their screens</li>
            <li><strong>Safety controls</strong> - Email reports and temporary Block &amp; Skip</li>
            <li><strong>Browser support</strong> - Device and network compatibility vary</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How It Works</h2>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Visit Barfi and confirm you&apos;re 18+ years old</li>
            <li>Allow camera and microphone access</li>
            <li>Click &quot;Start Matching&quot; to join the random queue</li>
            <li>Get paired with a random participant; their age is not independently verified</li>
            <li>Chat, skip, or open an email draft to report a concern</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Safety Guidelines for Adult Video Chat</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Never share personal information (real name, address, phone)</li>
            <li>Don&apos;t share financial information or passwords</li>
            <li>Use a neutral background to protect your privacy</li>
            <li>Do not show or share nudity or sexual content</li>
            <li>Respect boundaries - if someone says no, respect it</li>
            <li>Use Report to open an email draft; the report arrives only if you send it</li>
            <li>Use Block &amp; Skip to leave the current match; it is not a permanent ban</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Privacy Notes</h2>
          <p className="text-slate-700 mb-4">
            Barfi takes your privacy seriously:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>WebRTC</strong> - Calls may connect directly and can expose your public IP to the peer</li>
            <li><strong>No app recording</strong> - Participants may still record their own screens</li>
            <li><strong>No Chat Storage</strong> - Messages are not stored on our servers</li>
            <li><strong>Data handling</strong> - Active match data is temporary; hosting-provider log retention may differ</li>
            <li><strong>Encrypted WebRTC media</strong> - Encryption does not hide your IP from a direct-call peer or prevent screen recording</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Features</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Random matching; age is self-declared and location is not selected</li>
            <li>One-to-one video calls; direct connections may expose your IP address to the peer</li>
            <li>Skip to next person anytime</li>
            <li>Open an email draft to report a concern</li>
            <li>Temporarily block the current connection and skip</li>
            <li>Text chat alongside video</li>
            <li>No account required</li>
          </ul>

          <div className="mt-12 p-6 bg-pink-50 rounded-xl">
            <h3 className="text-xl font-semibold text-pink-900 mb-3">Start Adult Video Chat Now</h3>
            <p className="text-pink-800 mb-4">
              Wait time depends on other participants being online and available.
            </p>
            <Link 
              href="/chat"
              className="inline-block px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors font-medium"
            >
              Start Video Chat (18+)
            </Link>
          </div>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Frequently Asked Questions</h2>
          
          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Is this really 18+ only?</h3>
          <p className="text-slate-700 mb-4">
            Barfi is intended for adults 18 and older and asks users to self-confirm their age.
            This is not independent age verification, and the service cannot guarantee another
            participant&apos;s age. Minors must not use the service.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Do I need to create an account?</h3>
          <p className="text-slate-700 mb-4">
            No account is needed. Users self-confirm their age, and matching availability varies.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Is my privacy protected?</h3>
          <p className="text-slate-700 mb-4">
            The app does not intentionally record calls or save chat messages in a database.
            Direct peer-to-peer connections may expose your public IP to the other participant;
            read our Privacy Policy before using the service.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">What if I encounter inappropriate behavior?</h3>
          <p className="text-slate-700 mb-4">
            Report opens an email draft that reaches us only if you send it. Block &amp; Skip ends
            the current match; it is not a permanent ban and reconnecting may allow another match.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Is it free?</h3>
          <p className="text-slate-700 mb-4">
            Barfi is free to use with no subscription or premium tiers. Optional sponsored links may appear.
          </p>

          <RelatedLinks
            links={[
              { href: '/random-video-chat', label: 'Random video chat' },
              { href: '/safety', label: '18+ safety guidelines' },
              { href: '/privacy', label: 'Privacy policy' },
            ]}
          />
        </div>
      </div>
    </main>
  );
}
