import { SITE_NAME, SITE_URL } from '../../lib/constants';
import Link from 'next/link';

export const metadata = {
  title: `Free Video Call - No Signup Required | ${SITE_NAME}`,
  description: `Make free video calls with strangers worldwide. No signup, no registration, no cost. Instant 1-on-1 video calls. Adults 18+ only. Join Barfi now.`,
  openGraph: {
    title: `Free Video Call - No Signup Required | ${SITE_NAME}`,
    description: `Make free video calls with strangers worldwide. No signup, no registration, no cost.`,
    url: `${SITE_URL}/free-video-call`,
    siteName: SITE_NAME,
    type: 'website',
  },
};

export default function FreeVideoCallPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-6">Free Video Call</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-8">
            Make free video calls with strangers from around the world. No signup, no registration, 
            and absolutely no cost. Barfi offers instant 1-on-1 video calls without any barriers.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">100% Free Video Calls</h2>
          <p className="text-slate-700 mb-6">
            Barfi is completely free with no hidden costs, subscriptions, or premium features. 
            You can make unlimited video calls without ever paying a cent.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">No Signup Required</h2>
          <p className="text-slate-700 mb-6">
            Unlike other video call platforms, Barfi doesn't require you to create an account. 
            No email verification, no password to remember, no profile to build. Just visit the site, 
            confirm your age, and start making video calls instantly.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How to Make Free Video Calls</h2>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Visit barfi.online</li>
            <li>Confirm you're 18+ years old</li>
            <li>Allow camera and microphone access</li>
            <li>Click "Start Matching"</li>
            <li>Get paired with someone and start your free video call</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Features of Free Video Calls on Barfi</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>Unlimited Calls</strong> - No limits on how many calls you can make</li>
            <li><strong>No Time Limits</strong> - Talk as long as you want</li>
            <li><strong>HD Video</strong> - Clear video quality for better conversations</li>
            <li><strong>Audio Chat</strong> - Clear audio with mute/unmute controls</li>
            <li><strong>Text Chat</strong> - Send text messages during video calls</li>
            <li><strong>Skip Feature</strong> - Move to next person anytime</li>
            <li><strong>Mobile Compatible</strong> - Works on phones and tablets</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why Choose Barfi for Free Video Calls?</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>Truly Free</strong> - No costs, no subscriptions, no premium tiers</li>
            <li><strong>No Account</strong> - Start calling without registration</li>
            <li><strong>Instant</strong> - Get connected in seconds</li>
            <li><strong>Private</strong> - Peer-to-peer connections, no recording</li>
            <li><strong>Safe</strong> - Age-gated, report and block features</li>
            <li><strong>Global</strong> - Connect with people worldwide</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Tips for Better Video Calls</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Use good lighting for clear video</li>
            <li>Find a quiet environment for better audio</li>
            <li>Use a stable internet connection</li>
            <li>Position your camera at eye level</li>
            <li>Be respectful and kind to your call partner</li>
            <li>Have conversation topics ready</li>
          </ul>

          <div className="mt-12 p-6 bg-pink-50 rounded-xl">
            <h3 className="text-xl font-semibold text-pink-900 mb-3">Start Making Free Video Calls Now</h3>
            <p className="text-pink-800 mb-4">
              No signup, no cost, no waiting. Start video calling with strangers instantly.
            </p>
            <Link 
              href="/chat"
              className="inline-block px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors font-medium"
            >
              Start Free Video Call
            </Link>
          </div>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Frequently Asked Questions</h2>
          
          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Is it really free?</h3>
          <p className="text-slate-700 mb-4">
            Yes, Barfi is 100% free with no costs, subscriptions, or hidden fees. You can make 
            unlimited video calls without ever paying anything.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Do I need to create an account?</h3>
          <p className="text-slate-700 mb-4">
            No account needed! Just confirm you're 18+ and start making video calls immediately. 
            No signup, no registration, no email verification.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Are there time limits on calls?</h3>
          <p className="text-slate-700 mb-4">
            No time limits! You can talk as long as both you and your call partner want to continue 
            the conversation.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Can I use it on my phone?</h3>
          <p className="text-slate-700 mb-4">
            Yes, Barfi works on mobile browsers, so you can make free video calls from your phone 
            or tablet without downloading an app.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Is it safe?</h3>
          <p className="text-slate-700 mb-4">
            Barfi includes safety features like age verification, report buttons, and block features. 
            Always follow safety guidelines and trust your instincts during calls.
          </p>
        </div>
      </div>
    </main>
  );
}
