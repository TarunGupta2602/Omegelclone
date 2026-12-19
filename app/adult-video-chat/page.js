import { SITE_NAME, SITE_URL } from '../../lib/constants';
import Link from 'next/link';

export const metadata = {
  title: `Adult Video Chat - 18+ Random Video Calls | ${SITE_NAME}`,
  description: `Adult video chat platform for users 18+. Free random video calls with adults worldwide. No signup required. Safe and private. Join Barfi now.`,
  openGraph: {
    title: `Adult Video Chat - 18+ Random Video Calls | ${SITE_NAME}`,
    description: `Adult video chat platform for users 18+. Free random video calls with adults worldwide.`,
    url: `${SITE_URL}/adult-video-chat`,
    siteName: SITE_NAME,
    type: 'website',
  },
};

export default function AdultVideoChatPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-6">Adult Video Chat</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-8">
            Barfi is an adult video chat platform strictly for users 18 years and older. 
            Connect with adults from around the world through random video calls. 
            No signup required - just confirm your age and start chatting.
          </p>

          <div className="bg-rose-50 border-l-4 border-rose-500 p-4 mb-8">
            <p className="text-rose-800 font-medium">
              ⚠️ This platform is for adults 18+ only. Age verification is required before access.
            </p>
          </div>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why Choose Barfi for Adult Video Chat?</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>18+ Only</strong> - Age-gated platform for adult users</li>
            <li><strong>No Signup</strong> - Start chatting without registration</li>
            <li><strong>Free Forever</strong> - No costs, subscriptions, or hidden fees</li>
            <li><strong>Private & Secure</strong> - Peer-to-peer connections, no recording</li>
            <li><strong>Report & Block</strong> - Easy tools to handle inappropriate behavior</li>
            <li><strong>Mobile Friendly</strong> - Works on all devices</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How It Works</h2>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Visit Barfi and confirm you're 18+ years old</li>
            <li>Allow camera and microphone access</li>
            <li>Click "Start Matching" to find other adults</li>
            <li>Get paired with a random adult user</li>
            <li>Chat, skip, or report as needed</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Safety Guidelines for Adult Video Chat</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Never share personal information (real name, address, phone)</li>
            <li>Don't share financial information or passwords</li>
            <li>Use a neutral background to protect your privacy</li>
            <li>Ask for consent before sharing explicit content</li>
            <li>Respect boundaries - if someone says no, respect it</li>
            <li>Report harassment or inappropriate behavior immediately</li>
            <li>Block users who make you uncomfortable</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Privacy & Security</h2>
          <p className="text-slate-700 mb-4">
            Barfi takes your privacy seriously:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>Peer-to-Peer</strong> - Direct connections when possible for privacy</li>
            <li><strong>No Recording</strong> - We don't record or archive video conversations</li>
            <li><strong>No Chat Storage</strong> - Messages are not stored on our servers</li>
            <li><strong>Minimal Data</strong> - We collect only essential data for service operation</li>
            <li><strong>Secure Connection</strong> - Encrypted connections for your safety</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Features</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Random matching with adults worldwide</li>
            <li>1-on-1 private video calls</li>
            <li>Skip to next person anytime</li>
            <li>Report inappropriate users</li>
            <li>Block problematic users</li>
            <li>Text chat alongside video</li>
            <li>No account required</li>
          </ul>

          <div className="mt-12 p-6 bg-pink-50 rounded-xl">
            <h3 className="text-xl font-semibold text-pink-900 mb-3">Start Adult Video Chat Now</h3>
            <p className="text-pink-800 mb-4">
              Join thousands of adults already meeting new people on Barfi.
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
            Yes, Barfi is strictly for adults 18 years and older. We require age confirmation 
            before accessing the chat features. Minors are strictly prohibited.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Do I need to create an account?</h3>
          <p className="text-slate-700 mb-4">
            No account needed! Barfi requires no signup or registration. Just confirm your age 
            and start chatting immediately with other adults.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Is my privacy protected?</h3>
          <p className="text-slate-700 mb-4">
            Yes, we use peer-to-peer technology for direct connections when possible, don't record 
            conversations, and don't store chat messages. Read our Privacy Policy for more details.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">What if I encounter inappropriate behavior?</h3>
          <p className="text-slate-700 mb-4">
            Use the report button to flag inappropriate users, and use the block feature to prevent 
            further contact with them. We take reports seriously and take action against violators.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Is it free?</h3>
          <p className="text-slate-700 mb-4">
            Yes, Barfi is completely free with no costs, subscriptions, or premium features.
          </p>
        </div>
      </div>
    </main>
  );
}
