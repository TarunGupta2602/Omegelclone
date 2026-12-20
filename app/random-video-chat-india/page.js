import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '../../lib/constants';

export const metadata = {
  title: 'Random Video Chat India - Connect with Strangers | Barfi',
  description: 'Random video chat in India. Connect with strangers from across India and worldwide. Free, no signup required, instant 1-on-1 video calls. Adults 18+ only.',
  alternates: {
    canonical: `${SITE_URL}/random-video-chat-india`,
  },
  openGraph: {
    title: 'Random Video Chat India - Connect with Strangers | Barfi',
    description: 'Random video chat in India. Connect with strangers from across India and worldwide. Free, no signup required, instant 1-on-1 video calls. Adults 18+ only.',
    url: `${SITE_URL}/random-video-chat-india`,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Barfi - Random Video Chat India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Random Video Chat India - Connect with Strangers | Barfi',
    description: 'Random video chat in India. Connect with strangers from across India and worldwide. Free, no signup required, instant 1-on-1 video calls. Adults 18+ only.',
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function RandomVideoChatIndiaPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-8">Random Video Chat India</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-8">
            Looking for random video chat in India? Barfi connects you with strangers from across India and around 
            the world through instant 1-on-1 video calls. No signup required, completely free, and designed for 
            adults 18+. Whether you're in Mumbai, Delhi, Bangalore, or anywhere else in India, you can start 
            chatting in seconds.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why Barfi for Random Video Chat in India</h2>
          <p className="text-slate-700 mb-6">
            Barfi is built for simplicity and privacy. Here's why users across India choose us:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>No signup required</strong> — Start chatting immediately without creating an account or sharing personal details</li>
            <li><strong>Works in India</strong> — Optimized for Indian internet connections, including mobile data</li>
            <li><strong>Peer-to-peer privacy</strong> — Your video connects directly to other users; we don't store conversations</li>
            <li><strong>Mobile-friendly</strong> — Works perfectly on smartphones, which is how most Indians access the internet</li>
            <li><strong>Free forever</strong> — No subscription fees, no hidden charges, no premium tiers</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How to Start Random Video Chat in India</h2>
          <p className="text-slate-700 mb-6">
            Getting started is simple and takes less than a minute:
          </p>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Visit Barfi on your browser (works on Chrome, Safari, Firefox, and Edge)</li>
            <li>Confirm you are 18 years or older</li>
            <li>Allow camera and microphone access when prompted</li>
            <li>Click "Start Chatting" to begin matching</li>
            <li>Get paired with a random stranger instantly</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Connect with People Across India</h2>
          <p className="text-slate-700 mb-6">
            While Barfi connects you with users from around the world, you'll find plenty of people from India 
            online at any time. Whether you're looking to meet someone from your own city or want to connect with 
            people from different parts of the country, random matching makes every conversation a surprise.
          </p>
          <p className="text-slate-700 mb-6">
            Popular times for video chatting in India include evenings after work hours and weekends. But since 
            Barfi has users worldwide, there's always someone online to chat with, regardless of the time zone.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Privacy & Security</h2>
          <p className="text-slate-700 mb-6">
            Your privacy is important. Barfi uses WebRTC peer-to-peer technology, which means your video and audio 
            connect directly to other users when possible. We do not record or store video conversations on our 
            servers. Your IP address is used only for connection routing and is never shared with other users.
          </p>
          <p className="text-slate-700 mb-6">
            Since we don't require account creation, there's no profile data to protect. Just confirm your age and 
            start chatting. For more details, read our <Link href="/privacy" className="text-pink-600 hover:underline">Privacy Policy</Link>.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Safety Tips for Indian Users</h2>
          <p className="text-slate-700 mb-6">
            Staying safe while video chatting is important. Here are some tips:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Never share personal information like your phone number, address, or workplace</li>
            <li>Be cautious about sharing your location or city if you prefer privacy</li>
            <li>Use a neutral background to avoid revealing details about your home</li>
            <li>End the conversation immediately if you feel uncomfortable</li>
            <li>Report users who violate our safety guidelines</li>
            <li>Remember you can skip to the next person at any time</li>
          </ul>
          <p className="text-slate-700 mb-6">
            For complete safety guidelines, visit our <Link href="/safety" className="text-pink-600 hover:underline">Safety Guidelines</Link> page.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Random Video Chat on Mobile in India</h2>
          <p className="text-slate-700 mb-6">
            Most users in India access the internet through smartphones. Barfi is fully optimized for mobile browsers, 
            so you can video chat on your phone just as easily as on a computer. Whether you're using Jio, Airtel, 
            Vi, or any other network, Barfi works smoothly on 4G and 5G connections.
          </p>
          <p className="text-slate-700 mb-6">
            For the best mobile experience, use Chrome on Android or Safari on iOS. Make sure you have a stable 
            internet connection for smooth video quality. Close other apps that might be using bandwidth if you 
            experience lag.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Frequently Asked Questions</h2>
          
          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Is Barfi free in India?</summary>
            <p className="mt-2 text-slate-600">
              Yes, Barfi is completely free. There are no charges for using the service. Standard data rates from 
              your mobile provider may apply when using mobile data.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Does Barfi work on Jio and Airtel?</summary>
            <p className="mt-2 text-slate-600">
              Yes, Barfi works on all Indian mobile networks including Jio, Airtel, Vi, and BSNL. It works on 4G 
              and 5G connections. A stable internet connection is recommended for the best video quality.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Can I choose to match only with people from India?</summary>
            <p className="mt-2 text-slate-600">
              Matches are completely random and include users from around the world. While you may encounter people 
              from India, we don't offer location-based filtering. This keeps the experience spontaneous and 
              unpredictable.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">What languages do people speak on Barfi?</summary>
            <p className="mt-2 text-slate-600">
              Barfi users speak many languages. While English is common, you may encounter people speaking Hindi, 
              Tamil, Telugu, Bengali, and other languages. The platform itself is in English, but conversations 
              can be in any language.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Is Barfi safe to use?</summary>
            <p className="mt-2 text-slate-600">
              Barfi includes safety features like report and block buttons. However, as with any platform that 
              connects you with strangers, it's important to follow safety guidelines. Never share personal 
              information and end conversations that make you uncomfortable.
            </p>
          </details>

          <div className="bg-gradient-to-br from-pink-50 to-rose-100 p-8 rounded-lg text-center mt-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Start Random Video Chat in India</h2>
            <p className="text-slate-700 mb-6">
              Join users from Mumbai, Delhi, Bangalore, and across India. Connect with strangers instantly.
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
