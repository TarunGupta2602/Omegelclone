import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '../../lib/constants';
import RelatedLinks from '../components/RelatedLinks';

export const metadata = {
  title: 'Random Video Chat India - Connect with Strangers | Barfi',
  description: 'Free random video chat in India with no account required. Matching depends on available users and network compatibility. Intended for adults 18+.',
  alternates: {
    canonical: `${SITE_URL}/random-video-chat-india`,
  },
  openGraph: {
    title: 'Random Video Chat India - Connect with Strangers | Barfi',
    description: 'Free random video chat in India with no account required. Matching depends on available users and network compatibility. Intended for adults 18+.',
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
    description: 'Free random video chat in India with no account required. Matching depends on available users and network compatibility. Intended for adults 18+.',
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
            Looking for random video chat in India? Barfi lets you join a random one-to-one video
            queue without creating an account. Matches may be local or international, and wait
            times depend on who is online and whether the networks can connect.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why Barfi for Random Video Chat in India</h2>
          <p className="text-slate-700 mb-6">
            Barfi is a browser-based service with a simple random queue:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>No signup required</strong> — Join the queue without creating an account; match wait time varies</li>
            <li><strong>Network compatibility varies</strong> — Calls may fail on restrictive mobile or Wi-Fi networks</li>
            <li><strong>WebRTC calls</strong> — The app does not intentionally record calls; direct connections may expose your IP to a peer</li>
            <li><strong>Browser-based</strong> — Use a supported modern browser and grant camera/microphone permission</li>
            <li><strong>Free to use</strong> — No subscription or paid tier is required</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How to Start Random Video Chat in India</h2>
          <p className="text-slate-700 mb-6">
            To try the service:
          </p>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Open Barfi in a current browser; camera and WebRTC support vary by device</li>
            <li>Confirm you are 18 years or older</li>
            <li>Allow camera and microphone access when prompted</li>
            <li>Click &quot;Start Matching&quot; to join the queue</li>
            <li>Wait for an available participant; a match is not guaranteed to be instant</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Connect with People Across India</h2>
          <p className="text-slate-700 mb-6">
            Barfi matches randomly with people who are available; it does not offer a country or
            city filter. The site cannot guarantee that another participant from India is online.
          </p>
          <p className="text-slate-700 mb-6">
            Barfi does not publish India-specific traffic statistics, so it cannot recommend a
            guaranteed peak time. Availability changes with the number of people online and the
            network conditions at that moment.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Privacy & Security</h2>
          <p className="text-slate-700 mb-6">
            A camera frame can reveal details that are especially identifying in a local setting: a building sign, vehicle plate, work badge, or familiar landmark. Decide whether to show your surroundings and whether to mention your city before a call begins. Barfi does not require a profile; for information about connection data and video handling, read our <Link href="/privacy" className="text-pink-600 hover:underline">Privacy Policy</Link>.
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
            <li>Use Report to open an email draft and send it to safety@barfi.online</li>
            <li>Remember you can skip to the next person at any time</li>
          </ul>
          <p className="text-slate-700 mb-6">
            For complete safety guidelines, visit our <Link href="/safety" className="text-pink-600 hover:underline">Safety Guidelines</Link> page.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Random Video Chat on Mobile in India</h2>
          <p className="text-slate-700 mb-6">
            Most users in India access the internet through smartphones. Barfi is fully optimized for mobile browsers, 
            so you can use a supported mobile browser. Whether you&apos;re using Jio, Airtel,
            Vi, or any other network, compatibility can vary by device and network conditions.
          </p>
          <p className="text-slate-700 mb-6">
            Chrome on Android and Safari on iOS support the required browser features. Video quality
            and connection success vary with device, carrier, and network conditions.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Frequently Asked Questions</h2>
          
          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Is Barfi free in India?</summary>
            <p className="mt-2 text-slate-600">
              Barfi is free to use with no subscription or premium tiers. Optional sponsored links may appear.
              Standard data rates from your mobile provider may apply when using mobile data.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Does Barfi work on Jio and Airtel?</summary>
            <p className="mt-2 text-slate-600">
              Barfi is browser-based, but we cannot guarantee call compatibility on every carrier,
              device, or network. WebRTC calls may fail on restrictive connections.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Can I choose to match only with people from India?</summary>
            <p className="mt-2 text-slate-600">
              Barfi has no location filter. A random match may be from India or another country, and
              the service cannot guarantee a participant from a particular place.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">What languages do people speak on Barfi?</summary>
            <p className="mt-2 text-slate-600">
              Barfi does not offer a language filter or publish language statistics. You can ask
              which language the other person prefers, but a match in a particular language is not
              guaranteed.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Is Barfi safe to use?</summary>
            <p className="mt-2 text-slate-600">
              Barfi offers a report email draft and a temporary Block &amp; Skip control, but no
              in-chat moderation queue or permanent user bans. Never share personal information and
              end conversations that make you uncomfortable.
            </p>
          </details>

          <div className="bg-gradient-to-br from-pink-50 to-rose-100 p-8 rounded-lg text-center mt-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Start Random Video Chat in India</h2>
            <p className="text-slate-700 mb-6">
              Matching is random; Barfi cannot guarantee a participant from a particular city or country.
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
              { href: '/hi/random-video-chat', label: 'रैंडम वीडियो चैट हिंदी में' },
              { href: '/random-video-chat', label: 'Random video chat' },
              { href: '/safety', label: 'Safety guidelines' },
            ]}
          />
        </div>
      </div>
    </main>
  );
}
