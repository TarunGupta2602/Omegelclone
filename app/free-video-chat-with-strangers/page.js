import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '../../lib/constants';

export const metadata = {
  title: 'Free Video Chat with Strangers - No Signup | Barfi',
  description: 'Free video chat with strangers, no signup required. Connect instantly with random people worldwide through 1-on-1 video calls. Adults 18+ only.',
  alternates: {
    canonical: `${SITE_URL}/free-video-chat-with-strangers`,
  },
  openGraph: {
    title: 'Free Video Chat with Strangers - No Signup | Barfi',
    description: 'Free video chat with strangers, no signup required. Connect instantly with random people worldwide through 1-on-1 video calls. Adults 18+ only.',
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
    description: 'Free video chat with strangers, no signup required. Connect instantly with random people worldwide through 1-on-1 video calls. Adults 18+ only.',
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
            Barfi offers free video chat with strangers from around the world. No signup required, no hidden fees, 
            and instant connections. Simply confirm you're 18+, allow camera access, and start meeting new people 
            through 1-on-1 video calls. It's that simple.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why Choose Free Video Chat with Strangers</h2>
          <p className="text-slate-700 mb-6">
            Random video chat with strangers offers a unique way to meet people you'd never encounter otherwise. 
            Here's why Barfi makes it easy:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>Completely free</strong> — No subscription fees, no premium tiers, no hidden charges ever</li>
            <li><strong>No signup required</strong> — Skip the registration process and start chatting immediately</li>
            <li><strong>Instant matching</strong> — Get paired with a random stranger in seconds</li>
            <li><strong>Global community</strong> — Connect with people from different countries and cultures</li>
            <li><strong>Privacy-focused</strong> — Peer-to-peer technology means we don't store your video</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How Free Video Chat Works</h2>
          <p className="text-slate-700 mb-6">
            Getting started with free video chat on Barfi takes less than a minute:
          </p>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Visit Barfi in your browser (works on desktop and mobile)</li>
            <li>Confirm you are 18 years or older</li>
            <li>Grant camera and microphone permissions when prompted</li>
            <li>Click "Start Chatting" to join the matching queue</li>
            <li>Get paired with a random stranger instantly</li>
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
            Many video chat platforms require you to create an account, provide personal information, or link social 
            media profiles. Barfi takes a different approach. We don't require signup because:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Your privacy matters — no profile data to protect or potentially leak</li>
            <li>It's faster — jump straight into chatting without forms or verification steps</li>
            <li>It's anonymous — you control what you share in each conversation</li>
            <li>It's accessible — no email or phone number needed to get started</li>
          </ul>
          <p className="text-slate-700 mb-6">
            We use WebRTC peer-to-peer technology, which means your video and audio connect directly to other users 
            when possible. We do not record or store video conversations on our servers. For more details, read our 
            <Link href="/privacy" className="text-pink-600 hover:underline">Privacy Policy</Link>.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Staying Safe While Video Chatting</h2>
          <p className="text-slate-700 mb-6">
            Your safety is important. Here are essential tips for video chatting with strangers:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Never share personal information like your full name, address, or phone number</li>
            <li>Don't share financial details, passwords, or sensitive information</li>
            <li>Be cautious about sharing social media profiles or external links</li>
            <li>Use a neutral background to avoid revealing your location</li>
            <li>End the conversation immediately if you feel uncomfortable</li>
            <li>Report users who violate our safety guidelines</li>
            <li>Remember you can skip to the next person at any time</li>
          </ul>
          <p className="text-slate-700 mb-6">
            For complete safety guidelines, visit our <Link href="/safety" className="text-pink-600 hover:underline">Safety Guidelines</Link> page.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Free Video Chat on Mobile</h2>
          <p className="text-slate-700 mb-6">
            Barfi works seamlessly on mobile devices. Whether you're using an Android phone, iPhone, or tablet, 
            you can video chat with strangers from anywhere. The mobile-optimized interface ensures a smooth 
            experience on smaller screens.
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
              Yes, Barfi is completely free. There are no subscription fees, no premium features locked behind 
              paywalls, and no hidden charges. Use all features without paying anything.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Why no signup?</summary>
            <p className="mt-2 text-slate-600">
              We believe video chat should be accessible and private. No signup means no personal data to protect, 
              faster access to chatting, and complete anonymity. You control what you share in each conversation.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Can I choose who I match with?</summary>
            <p className="mt-2 text-slate-600">
              Matches are completely random. This is part of the experience — you never know who you'll meet next. 
              If you don't want to continue with someone, simply skip to the next person.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Is my video recorded?</summary>
            <p className="mt-2 text-slate-600">
              No. We use WebRTC peer-to-peer technology, which connects your video directly to other users when 
              possible. We do not record or store video conversations on our servers.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">What if I encounter inappropriate behavior?</summary>
            <p className="mt-2 text-slate-600">
              Use the report button during a chat to flag the user. For serious issues, email safety@barfi.online 
              with details. We investigate reports and take action against violators.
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
              No signup, no fees, just instant connections. Meet new people from around the world today.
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
