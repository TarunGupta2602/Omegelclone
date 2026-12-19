import { SITE_NAME, SITE_URL } from '../../lib/constants';
import Link from 'next/link';

export const metadata = {
  title: `Random Video Chat - Meet Strangers Online | ${SITE_NAME}`,
  description: `Free random video chat to meet strangers worldwide. No signup required. Instant 1-on-1 video connections with people from around the globe. Adults 18+ only.`,
  openGraph: {
    title: `Random Video Chat - Meet Strangers Online | ${SITE_NAME}`,
    description: `Free random video chat to meet strangers worldwide. No signup required. Instant 1-on-1 video connections.`,
    url: `${SITE_URL}/random-video-chat`,
    siteName: SITE_NAME,
    type: 'website',
  },
};

export default function RandomVideoChatPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-6">Random Video Chat</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-8">
            Connect instantly with strangers from around the world through random video chat. 
            No signup required - just click and start meeting new people in seconds.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">What is Random Video Chat?</h2>
          <p className="text-slate-700 mb-6">
            Random video chat platforms pair you with random strangers for live video conversations. 
            Unlike traditional social media, there's no need to create profiles or follow people - 
            you're matched instantly with someone new each time.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why Choose Barfi for Random Video Chat?</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>100% Free</strong> - No hidden costs or premium features</li>
            <li><strong>No Signup</strong> - Start chatting immediately without registration</li>
            <li><strong>Instant Connections</strong> - Get matched with strangers in seconds</li>
            <li><strong>Private & Secure</strong> - Peer-to-peer connections, no recording</li>
            <li><strong>18+ Only</strong> - Age-gated for adult users</li>
            <li><strong>Works Everywhere</strong> - Desktop and mobile compatible</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How to Start Random Video Chat</h2>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Visit Barfi and confirm you're 18+</li>
            <li>Allow camera and microphone access</li>
            <li>Click "Start Matching" to join the queue</li>
            <li>Get paired with a random stranger</li>
            <li>Chat, skip, or report as needed</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Safety Tips for Random Video Chat</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Never share personal information (name, address, phone)</li>
            <li>Use a neutral background to protect your privacy</li>
            <li>Trust your instincts - end conversations if uncomfortable</li>
            <li>Use the report feature for inappropriate behavior</li>
            <li>Don't feel obligated to continue any conversation</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Features</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Random matching with users worldwide</li>
            <li>1-on-1 private video calls</li>
            <li>Skip to next person anytime</li>
            <li>Report and block problematic users</li>
            <li>Text chat alongside video</li>
            <li>No account required</li>
          </ul>

          <div className="mt-12 p-6 bg-pink-50 rounded-xl">
            <h3 className="text-xl font-semibold text-pink-900 mb-3">Ready to Start Chatting?</h3>
            <p className="text-pink-800 mb-4">
              Join thousands of users already meeting new people on Barfi.
            </p>
            <Link 
              href="/chat"
              className="inline-block px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors font-medium"
            >
              Start Random Video Chat
            </Link>
          </div>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Frequently Asked Questions</h2>
          
          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Is random video chat safe?</h3>
          <p className="text-slate-700 mb-4">
            When used responsibly and following safety guidelines, random video chat can be safe. 
            Barfi includes age verification, report features, and moderation to help protect users.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Do I need to create an account?</h3>
          <p className="text-slate-700 mb-4">
            No! Barfi requires no signup or registration. Just visit the site, confirm your age, 
            and start chatting immediately.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Can I use random video chat on my phone?</h3>
          <p className="text-slate-700 mb-4">
            Yes, Barfi works on both desktop and mobile browsers, so you can random video chat 
            from anywhere with an internet connection.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Is it really free?</h3>
          <p className="text-slate-700 mb-4">
            Yes, Barfi is completely free with no hidden costs, premium features, or subscriptions.
          </p>
        </div>
      </div>
    </main>
  );
}
