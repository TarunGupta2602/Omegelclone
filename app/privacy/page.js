import { SITE_NAME, SITE_URL } from '../../lib/constants';

export const metadata = {
  title: 'Privacy Policy - Barfi Random Video Chat',
  description: 'Privacy policy for Barfi random video chat. Learn how we protect your data and privacy with WebRTC peer-to-peer technology.',
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
  openGraph: {
    title: 'Privacy Policy - Barfi Random Video Chat',
    description: 'Privacy policy for Barfi random video chat. Learn how we protect your data and privacy with WebRTC peer-to-peer technology.',
    url: `${SITE_URL}/privacy`,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Barfi - Privacy Policy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy - Barfi Random Video Chat',
    description: 'Privacy policy for Barfi random video chat. Learn how we protect your data and privacy with WebRTC peer-to-peer technology.',
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function PrivacyPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-8">Privacy Policy</h1>
        
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">1. Information We Collect</h2>
          <p className="text-slate-700 mb-4">
            The application has no user-account database. Its server keeps active socket and room
            state in memory to connect participants and relay signaling and chat messages during a
            session. Network connections necessarily involve IP addresses. In peer-to-peer calls,
            the other participant may be able to see your IP address.
          </p>
          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">2. Video & Audio Data</h2>
          <p className="text-slate-700 mb-4">
            We use WebRTC peer-to-peer technology for video and audio streaming. This means:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Your video and audio connect directly to the other participant when possible</li>
            <li>In peer-to-peer calls, the other participant may be able to see your IP address</li>
            <li>The Barfi application does not record video or audio conversations</li>
            <li>Text messages are relayed to the peer and are not saved by the application</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">3. Browser Storage</h2>
          <p className="text-slate-700 mb-6">
            We use local browser storage to remember your age confirmation.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">4. Data Retention</h2>
          <p className="text-slate-700 mb-6">
            The application has no persistent report store or chat-message database. The in-chat block
            control does not submit a report. Hosting and network providers may retain logs under their
            own retention policies; contact those providers for details about their processing.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">5. Third-Party Services</h2>
          <p className="text-slate-700 mb-6">
            The application uses public STUN servers operated by Google and Cloudflare to help browsers
            establish WebRTC connections. The application does not configure a TURN relay. These STUN
            services handle connection information; consult their policies for details.
          </p>
          <p className="text-slate-700 mb-6">
            The footer contains one sponsored SmartLink to a third-party destination. That destination
            may collect technical information, such as your IP address and browser details, and may use
            cookies or similar technologies under its own privacy policy.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">6. Your Rights</h2>
          <p className="text-slate-700 mb-6">
            You have the right to access, correct, or delete your personal data. Contact us at 
            privacy@barfi.online for any privacy-related requests.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">7. Security</h2>
          <p className="text-slate-700 mb-6">
            WebRTC encrypts media in transit. Peer-to-peer connections still expose connection details,
            and the other participant may capture what appears on their device. Avoid sharing information
            you do not want the other participant to see or hear.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">8. Children&apos;s Privacy</h2>
          <p className="text-slate-700 mb-6">
            Barfi is intended only for adults 18 years of age or older. The age gate is a self-declaration,
            not independent age verification. If you are under 18, do not use this service.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">9. Changes to This Policy</h2>
          <p className="text-slate-700 mb-6">
            We may update this privacy policy from time to time. Continued use of the service 
            constitutes acceptance of any changes.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">10. Contact Us</h2>
          <p className="text-slate-700">
            For privacy-related questions, contact us at{' '}
            <a href="mailto:privacy@barfi.online" className="text-pink-600 hover:underline">
              privacy@barfi.online
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
