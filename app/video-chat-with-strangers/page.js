import { SITE_NAME, SITE_URL } from '../../lib/constants';
import Link from 'next/link';

export const metadata = {
  title: `Video Chat with Strangers - Meet New People | ${SITE_NAME}`,
  description: `Video chat with strangers from around the world. Free 1-on-1 video calls with random people. No signup required. Safe and private. Adults 18+ only.`,
  openGraph: {
    title: `Video Chat with Strangers - Meet New People | ${SITE_NAME}`,
    description: `Video chat with strangers from around the world. Free 1-on-1 video calls with random people.`,
    url: `${SITE_URL}/video-chat-with-strangers`,
    siteName: SITE_NAME,
    type: 'website',
  },
};

export default function VideoChatWithStrangersPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-6">Video Chat with Strangers</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-8">
            Connect with strangers from around the world through live video chat. 
            Meet new people, have interesting conversations, and make connections 
            without leaving your home. No signup required.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why Video Chat with Strangers?</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>Meet Diverse People</strong> - Connect with people from different cultures and backgrounds</li>
            <li><strong>Practice Languages</strong> - Learn and practice new languages with native speakers</li>
            <li><strong>Make Friends</strong> - Form genuine connections without social media pressure</li>
            <li><strong>No Commitment</strong> - Chat freely without building profiles or following people</li>
            <li><strong>Instant Connection</strong> - Start talking to someone new in seconds</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How Barfi Works</h2>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Confirm you are 18+ years old</li>
            <li>Allow camera and microphone access</li>
            <li>Click "Start Matching" to find a stranger</li>
            <li>Get paired with someone random</li>
            <li>Chat, skip, or report as needed</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Safety When Chatting with Strangers</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Never share personal information (full name, address, phone number)</li>
            <li>Don't share financial details or passwords</li>
            <li>Use a neutral background to protect your location</li>
            <li>Be cautious about sharing social media profiles</li>
            <li>Trust your instincts - end conversations if uncomfortable</li>
            <li>Report inappropriate behavior immediately</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Tips for Better Conversations</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Be respectful and kind to everyone you meet</li>
            <li>Ask open-ended questions to keep conversations flowing</li>
            <li>Share interesting facts about yourself</li>
            <li>Listen actively to what the other person says</li>
            <li>Have some conversation topics ready</li>
            <li>Don't take it personally if someone skips</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Features for Stranger Video Chat</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Random matching with users worldwide</li>
            <li>Private 1-on-1 video calls</li>
            <li>Skip to next person anytime</li>
            <li>Report and block features</li>
            <li>Text chat alongside video</li>
            <li>No account or signup required</li>
            <li>Mobile and desktop compatible</li>
          </ul>

          <div className="mt-12 p-6 bg-pink-50 rounded-xl">
            <h3 className="text-xl font-semibold text-pink-900 mb-3">Start Meeting Strangers Now</h3>
            <p className="text-pink-800 mb-4">
              Join Barfi and start video chatting with strangers from around the world.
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
            Yes, when using a platform with safety features like Barfi. We have age verification, 
            report systems, and moderation to help keep the platform safe. Always follow safety 
            guidelines and trust your instincts.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Do I need to create an account?</h3>
          <p className="text-slate-700 mb-4">
            No account needed! Barfi is completely free and requires no signup. Just visit the site, 
            confirm your age, and start chatting with strangers immediately.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">What should I talk about with strangers?</h3>
          <p className="text-slate-700 mb-4">
            Start with simple topics like where they're from, their interests, hobbies, or ask about 
            their culture. Be respectful and open-minded. If the conversation isn't flowing, it's 
            okay to skip to the next person.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Can I choose who I chat with?</h3>
          <p className="text-slate-700 mb-4">
            Barfi matches you randomly with strangers, which is part of the fun - you never know who 
            you'll meet next! If you're not enjoying the conversation, you can skip to find someone new.
          </p>
        </div>
      </div>
    </main>
  );
}
