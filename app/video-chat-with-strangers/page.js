import { SITE_NAME, SITE_URL } from '../../lib/constants';
import Link from 'next/link';
import LandingPageDetails from '../components/LandingPageDetails';

const pageTitle = `Video Chat with Strangers Online | ${SITE_NAME}`;
const pageDescription =
  'Start a browser-based video chat with strangers without an account. Learn what random matching, privacy, and safety controls really mean. For users 18+.';

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: `${SITE_URL}/video-chat-with-strangers`,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${SITE_URL}/video-chat-with-strangers`,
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

export default function VideoChatWithStrangersPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-6">Video Chat with Strangers Online</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-8">
            Join a random queue for one-to-one video chat without creating an account. A match
            depends on another participant being available and a compatible network connection;
            Barfi does not let you choose a country or guarantee where someone is located.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why Video Chat with Strangers?</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>Meet Diverse People</strong> - Connect with people from different cultures and backgrounds</li>
            <li><strong>Practice Languages</strong> - Learn and practice new languages with native speakers</li>
            <li><strong>Make Friends</strong> - Form genuine connections without social media pressure</li>
            <li><strong>No Commitment</strong> - Chat freely without building profiles or following people</li>
            <li><strong>Random queue</strong> - Wait time depends on another participant being available</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How Barfi Works</h2>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Confirm you are 18+ years old</li>
            <li>Allow camera and microphone access</li>
            <li>Click &quot;Start Matching&quot; to join the random queue</li>
            <li>Wait for an available participant; a match is not guaranteed</li>
            <li>Chat, skip, or open an email draft to report a concern</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Safety When Chatting with Strangers</h2>
          <p className="text-slate-700 mb-6">
            A good first conversation does not need to become personal. Start with low-stakes topics, avoid exchanging contact details before you are comfortable, and do not follow links or download files sent by someone you just met. If the other person ignores a boundary, end the call. Report opens an email draft; send it to deliver your report.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Tips for Better Conversations</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Be respectful and kind to everyone you meet</li>
            <li>Ask open-ended questions to keep conversations flowing</li>
            <li>Share interesting facts about yourself</li>
            <li>Listen actively to what the other person says</li>
            <li>Have some conversation topics ready</li>
            <li>Don&apos;t take it personally if someone skips</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Features for Stranger Video Chat</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Random matches; participants may be local or international, with no location guarantee</li>
            <li>Choose a self-reported gender preference; it does not verify identity</li>
            <li>One-to-one WebRTC calls; direct connections may expose your IP address to the peer</li>
            <li>Skip to next person anytime</li>
            <li>Report opens an email draft; Block &amp; Skip ends the current match</li>
            <li>Text chat alongside video</li>
            <li>No account or signup required</li>
            <li>Mobile and desktop compatible</li>
          </ul>

          <div className="mt-12 p-6 bg-pink-50 rounded-xl">
            <h3 className="text-xl font-semibold text-pink-900 mb-3">Start Meeting Strangers Now</h3>
            <p className="text-pink-800 mb-4">
              Join the random queue; wait time and call connectivity depend on availability and network conditions.
            </p>
            <Link 
              href="/chat"
              className="inline-block px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors font-medium"
            >
              Start Video Chat
            </Link>
          </div>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Frequently Asked Questions</h2>
          
          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Is it safe to video chat with strangers?</h3>
          <p className="text-slate-700 mb-4">
            Random video chat has risks. Barfi asks users to self-confirm they are 18+, but does
            not independently verify age or provide an in-chat moderation queue. Reports open an
            email draft, and Block &amp; Skip only ends the current match.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Do I need to create an account?</h3>
          <p className="text-slate-700 mb-4">
            No account is needed. Barfi is free to use; users self-confirm they are 18+, and
            matching depends on available participants and network compatibility.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">What should I talk about with strangers?</h3>
          <p className="text-slate-700 mb-4">
            Start with simple topics like their interests or hobbies. Be respectful and open-minded.
            If the conversation isn&apos;t flowing, it&apos;s
            okay to skip to the next person.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Can I choose who I chat with?</h3>
          <p className="text-slate-700 mb-4">
            You can set a self-reported gender preference, but matches still depend on mutual
            compatibility and availability. You cannot select a specific person, and identities
            are not verified. Skip anytime if you do not want to continue.
          </p>
          <LandingPageDetails page="video" />
        </div>
      </div>
    </main>
  );
}
