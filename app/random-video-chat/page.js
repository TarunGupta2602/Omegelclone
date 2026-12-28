import { SITE_NAME, SITE_URL } from '../../lib/constants';
import Link from 'next/link';
import RelatedLinks from '../components/RelatedLinks';
import LandingPageDetails from '../components/LandingPageDetails';

const pageTitle = `Random Video Chat Online: Free, No Signup | ${SITE_NAME}`;
const pageDescription =
  'Try random video chat in your browser without an account. Matches and WebRTC calls depend on availability and network compatibility. For users 18+; age is self-confirmed.';

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: `${SITE_URL}/random-video-chat`,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${SITE_URL}/random-video-chat`,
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

export default function RandomVideoChatPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-6">Random Video Chat Online</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-8">
            Join a random video chat queue without creating an account. A match depends on another
            participant being online and a compatible network connection.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">What is Random Video Chat?</h2>
          <p className="text-slate-700 mb-6">
            Random video chat platforms pair you with random strangers for live video conversations. 
            Unlike traditional social media, there are no profiles to create. When another
            participant is available, the service pairs users for a live conversation.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why Choose Barfi for Random Video Chat?</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>Free to use</strong> - No subscription or paid tier is required</li>
            <li><strong>No signup</strong> - Join the queue without creating an account; wait time varies</li>
            <li><strong>Random matching</strong> - Wait time depends on other people being available</li>
            <li><strong>WebRTC calls</strong> - The app does not intentionally record calls; peers may record their screens</li>
            <li><strong>18+ intended</strong> - Users self-confirm their age; it is not independently verified</li>
            <li><strong>Browser support</strong> - Device and network compatibility vary</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How to Start Random Video Chat</h2>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Visit Barfi and confirm you&apos;re 18+</li>
            <li>Allow camera and microphone access</li>
            <li>Select your gender and matching preference, then click &quot;Start Matching&quot;</li>
            <li>Wait for an available participant; a match is not guaranteed</li>
            <li>Chat, leave, or open an email draft to report a concern</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Safety Tips for Random Video Chat</h2>
          <p className="text-slate-700 mb-6">
            Random matching means you cannot know who will appear next. Keep anything identifying out of the camera frame, and treat requests to move to another site or share contact details as a reason to pause. You can leave a match without explaining; use the report control when conduct violates the platform rules.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Features</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Random matching; there is no country filter or location guarantee</li>
            <li>Choose a self-reported gender preference; identities are not verified</li>
            <li>One-to-one video calls (direct connections may expose your IP address to the peer)</li>
            <li>Skip to next person anytime</li>
            <li>Email-based reporting and temporary Block &amp; Skip controls</li>
            <li>Text chat alongside video</li>
            <li>No account required</li>
          </ul>

          <div className="mt-12 p-6 bg-pink-50 rounded-xl">
            <h3 className="text-xl font-semibold text-pink-900 mb-3">Ready to Start Chatting?</h3>
            <p className="text-pink-800 mb-4">
              Matching availability depends on how many people are online and waiting.
            </p>
            <Link 
              href="/chat"
              className="inline-block px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors font-medium"
            >
              Start Random Video Chat
            </Link>
          </div>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Frequently Asked Questions</h2>
          
          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">How does random matching work?</h3>
          <p className="text-slate-700 mb-4">
            Choose a self-reported gender preference before joining. Barfi pairs mutually compatible users when they are available, but you cannot select a specific person or country, and identities are not verified.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Can I end a match whenever I want?</h3>
          <p className="text-slate-700 mb-4">
            Yes. Use the next or end control to leave a conversation at any point. You do not need to negotiate or give a reason to end a call.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Why might a match take longer?</h3>
          <p className="text-slate-700 mb-4">
            Matching depends on other people being online and available. If the queue is quiet, wait a little and check that your connection is stable before trying again.
          </p>

          <LandingPageDetails page="random" />
          <RelatedLinks
            links={[
              { href: '/free-video-chat-with-strangers', label: 'Free video chat with strangers' },
              { href: '/omegle-alternative', label: 'Omegle alternative' },
              { href: '/safety', label: 'Video chat safety guidelines' },
            ]}
          />
        </div>
      </div>
    </main>
  );
}
