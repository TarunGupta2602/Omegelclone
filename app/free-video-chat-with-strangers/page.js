import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '../../lib/constants';
import RelatedLinks from '../components/RelatedLinks';

export const metadata = {
  title: 'Free Video Chat with Strangers - No Signup | Barfi',
  description: 'Free random video chat with no account required. Matching depends on available users and network compatibility. Intended for adults 18+.',
  alternates: {
    canonical: `${SITE_URL}/free-video-chat-with-strangers`,
  },
  openGraph: {
    title: 'Free Video Chat with Strangers - No Signup | Barfi',
    description: 'Free random video chat with no account required. Matching depends on available users and network compatibility. Intended for adults 18+.',
    url: `${SITE_URL}/free-video-chat-with-strangers`,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Barfi - Free Video Chat with Strangers',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Video Chat with Strangers - No Signup | Barfi',
    description: 'Free random video chat with no account required. Matching depends on available users and network compatibility. Intended for adults 18+.',
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function FreeVideoChatWithStrangersPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-8">Free Video Chat with Strangers</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-8">
            Barfi offers free random video chat without an account. Matches may be local or
            international; there is no country filter or guarantee of who is online. Confirm that
            you are at least 18, allow camera and microphone access, and join the queue.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why Choose Free Video Chat with Strangers</h2>
          <p className="text-slate-700 mb-6">
            Barfi offers a simple browser-based random queue. Check its current features and limits:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>Free to use</strong> — No subscription or premium tiers; optional sponsored links may appear</li>
            <li><strong>No signup required</strong> — Join without creating an account; a match may not be immediately available</li>
            <li><strong>Random matching</strong> — Wait time depends on who is online and available</li>
            <li><strong>Random matches</strong> — No location filter; participant availability varies</li>
            <li><strong>WebRTC calls</strong> — The app does not intentionally record calls; direct connections may expose your IP to a peer</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How Free Video Chat Works</h2>
          <p className="text-slate-700 mb-6">
            To try free video chat on Barfi:
          </p>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Visit Barfi in your browser (works on desktop and mobile)</li>
            <li>Confirm you are 18 years or older</li>
            <li>Grant camera and microphone permissions when prompted</li>
            <li>Click &quot;Start Matching&quot; to join the queue</li>
            <li>Wait for an available participant; matching is not guaranteed to be instant</li>
            <li>Chat as long as you like, or skip to the next person</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">The Benefits of Video Chatting with Strangers</h2>
          <p className="text-slate-700 mb-6">
            Video chatting with strangers can be a rewarding experience when done safely. Here are some benefits:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>Meet new people</strong> — Expand your social circle beyond your immediate community</li>
            <li><strong>Practice communication</strong> — Improve your conversational skills with diverse individuals</li>
            <li><strong>Learn about cultures</strong> — Connect with people from different backgrounds and countries</li>
            <li><strong>Spontaneous conversations</strong> — Every match is a surprise, keeping things interesting</li>
            <li><strong>No commitment</strong> — Skip to the next person anytime without awkward explanations</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Privacy & No-Signup Approach</h2>
          <p className="text-slate-700 mb-6">
            Skipping registration means you do not create a Barfi profile, but it does not make a live video call anonymous: your face, voice, surroundings, and anything you choose to say are visible to the person you meet. Keep the camera frame intentional and decide what you want to share before joining.
          </p>
          <p className="text-slate-700 mb-6">
            Video and audio use WebRTC and may connect directly; the app does not intentionally record calls. A direct connection may expose your public IP address to the other participant, and another participant can record their screen. Read the <Link href="/privacy" className="text-pink-600 hover:underline">Privacy Policy</Link> for details.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Staying Safe While Video Chatting</h2>
          <p className="text-slate-700 mb-6">
            No-signup access does not make a call anonymous. Avoid moving to external links or sharing a phone number just because a stranger asks. Leave a call that feels wrong. The in-chat report link opens an email draft; send it to deliver your report.
          </p>
          <p className="text-slate-700 mb-6">
            For complete safety guidelines, visit our <Link href="/safety" className="text-pink-600 hover:underline">Safety Guidelines</Link> page.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Free Video Chat on Mobile</h2>
          <p className="text-slate-700 mb-6">
            Barfi can be used in supported mobile browsers on phones and tablets. Device and
            network compatibility vary, and calls may not connect on every mobile network.
          </p>
          <p className="text-slate-700 mb-6">
            For the best mobile experience, use Chrome on Android or Safari on iOS. Make sure you have a stable 
            internet connection — Wi-Fi is recommended for the best video quality, though 4G and 5G connections 
            also work well.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Frequently Asked Questions</h2>
          
          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Is Barfi really free?</summary>
            <p className="mt-2 text-slate-600">
              Barfi is free to use with no subscription or paid tier. Sponsored links may be
              present, and your mobile carrier may charge for data.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Why no signup?</summary>
            <p className="mt-2 text-slate-600">
              No signup means you do not create a Barfi account; it does not make the call anonymous.
              Your IP may be visible to the other participant during direct WebRTC connections.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Can I choose who I match with?</summary>
            <p className="mt-2 text-slate-600">
              Matches are random, and you cannot choose a specific person. If you don&apos;t want to
              continue, skip to the next match.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Does Barfi record my video?</summary>
            <p className="mt-2 text-slate-600">
              The app does not intentionally record calls. Another participant can still record
              their screen or use another device to capture the call.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">What if I encounter inappropriate behavior?</summary>
            <p className="mt-2 text-slate-600">
              Report opens an email draft with the reason and details you provide. Barfi receives
              the report only if you send the email. Block &amp; Skip ends the current match and is
              not a permanent ban.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Can I use Barfi without a camera?</summary>
            <p className="mt-2 text-slate-600">
              Camera access is required for video chat. The platform is designed for face-to-face video 
              conversations. If you prefer text-only chat, Barfi may not be the right fit.
            </p>
          </details>

          <div className="bg-gradient-to-br from-pink-50 to-rose-100 p-8 rounded-lg text-center mt-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Start Free Video Chat with Strangers</h2>
            <p className="text-slate-700 mb-6">
              No account is required. Matching depends on other people being online and compatible networks.
            </p>
            <Link
              href="/chat"
              className="inline-block px-8 py-4 bg-pink-600 text-white rounded-xl font-semibold hover:bg-pink-700 transition-colors text-lg"
            >
              Start Chatting Now
            </Link>
          </div>

          <RelatedLinks
            links={[
              { href: '/random-video-chat', label: 'Random video chat' },
              { href: '/free-video-call', label: 'Free video calls' },
              { href: '/safety', label: 'Safety guidelines' },
            ]}
          />
        </div>
      </div>
    </main>
  );
}
