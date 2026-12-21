import { SITE_NAME, SITE_URL } from '../../lib/constants';

export const metadata = {
  title: 'About Barfi - Free Random Video Chat Platform',
  description: 'Learn about Barfi, a free random video chat platform intended for adults 18+. Match availability varies; no account is required.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'About Barfi - Free Random Video Chat Platform',
    description: 'Learn about Barfi, a free random video chat platform intended for adults 18+. Match availability varies; no account is required.',
    url: `${SITE_URL}/about`,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Barfi - About Us',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Barfi - Free Random Video Chat Platform',
    description: 'Learn about Barfi, a free random video chat platform intended for adults 18+. Match availability varies; no account is required.',
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-8">About Barfi</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-6">
            Barfi is a free random video chat platform that can match you with another available participant.
            Our platform supports random 1-on-1 video conversations without requiring signup or registration.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">What We Offer</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700">
            <li>Free random video matching with strangers</li>
            <li>No signup or account required</li>
            <li>One-to-one webcam calls when a match is available</li>
            <li>Works on WebRTC-compatible desktop and mobile browsers</li>
            <li>Peer-to-peer WebRTC calls may expose your IP address to the other participant</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How It Works</h2>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700">
            <li>Confirm you are 18+ years old</li>
            <li>Allow camera and microphone access</li>
            <li>Click &quot;Start Matching&quot; to join the queue</li>
            <li>Wait for a random match when another participant is available</li>
            <li>Chat, skip, or block and skip the current peer</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Our Mission</h2>
          <p className="text-slate-700 mb-6">
            We believe in creating a simple, accessible platform for adults to connect through video chat. 
            Barfi provides a browser-based way for adults to have spontaneous video conversations.
            Matching is random and does not filter by location or language.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Age Requirement</h2>
          <p className="text-slate-700 mb-6">
            Barfi is intended for adults 18 years and older. Before starting a chat, users confirm
            their age in the browser. This self-declaration is not independent age verification.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Privacy & Security</h2>
          <p className="text-slate-700 mb-6">
            We use WebRTC peer-to-peer technology, which means your video streams connect directly
            to another participant when possible. The other participant may be able to see your IP
            address. Barfi does not record video or audio conversations on its servers.
            For more details, please review our Privacy Policy.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Contact Us</h2>
          <p className="text-slate-700">
            Have questions or concerns? Reach out to us at{' '}
            <a href="mailto:support@barfi.online" className="text-pink-600 hover:underline">
              support@barfi.online
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
