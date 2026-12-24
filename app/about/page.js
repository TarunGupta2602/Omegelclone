import { SITE_NAME, SITE_URL } from '../../lib/constants';

export const metadata = {
  title: 'About Barfi - Free Random Video Chat Platform',
  description: 'Learn about Barfi, a free random video chat platform for adults 18+. No account is required; matching availability varies.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'About Barfi - Free Random Video Chat Platform',
    description: 'Learn about Barfi, a free random video chat platform for adults 18+. No account is required; matching availability varies.',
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
    description: 'Learn about Barfi, a free random video chat platform for adults 18+. No account is required; matching availability varies.',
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
            Barfi is a free, browser-based random video chat for adults. No account is required, but
            matches depend on another participant being available and the network being able to
            connect. The age prompt is self-declaration, not independent age verification.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">What We Offer</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700">
            <li>Free random matching when another participant is available</li>
            <li>No signup or account required</li>
            <li>One-to-one WebRTC calls; connection success varies by network</li>
            <li>Use a supported desktop or mobile browser; device support varies</li>
            <li>Direct calls may expose your public IP to the other participant</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How It Works</h2>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700">
            <li>Confirm you are 18+ years old</li>
            <li>Allow camera and microphone access</li>
            <li>Click &quot;Start Matching&quot; to join the queue</li>
            <li>Wait for an available participant; a match is not guaranteed</li>
            <li>Chat, leave, or open an email draft to report a concern</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Our Mission</h2>
          <p className="text-slate-700 mb-6">
            We believe in creating a simple, accessible platform for adults to connect through video chat. 
            Our goal is to provide a simple way to start spontaneous conversations. Random chat
            carries risks; review the safety guidance and leave any conversation that feels wrong.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Age Requirement</h2>
          <p className="text-slate-700 mb-6">
            Barfi is intended for adults 18 years and older. Users self-confirm their age; this is
            not independent age verification. Minors must not use the platform.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Privacy & Security</h2>
          <p className="text-slate-700 mb-6">
            WebRTC calls may connect directly, which can expose your public IP to the other
            participant. The app does not intentionally record calls, but participants may record
            their screens. Review our Privacy Policy for details.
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
