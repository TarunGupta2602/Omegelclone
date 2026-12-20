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
          <p className="text-sm text-slate-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">1. Information We Collect</h2>
          <p className="text-slate-700 mb-4">
            Barfi collects minimal information necessary to provide our video chat service:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Browser type and version</li>
            <li>Operating system</li>
            <li>IP address (for connection routing)</li>
            <li>Camera and microphone access (with your permission)</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">2. Video & Audio Data</h2>
          <p className="text-slate-700 mb-4">
            We use WebRTC peer-to-peer technology for video and audio streaming. This means:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Your video and audio connect directly to other users when possible</li>
            <li>We do not record or archive video conversations</li>
            <li>We do not store chat messages</li>
            <li>Streams are not saved on our servers</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">3. Cookies</h2>
          <p className="text-slate-700 mb-6">
            We use browser storage to remember your age confirmation and limit the frequency of
            advertising scripts. The popunder frequency limit is stored locally in your browser and
            allows at most one script load per 60 minutes.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">4. Data Retention</h2>
          <p className="text-slate-700 mb-6">
            We do not retain personal data beyond what is necessary for service operation. 
            Connection logs are automatically deleted after a short period.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">5. Third-Party Services</h2>
          <p className="text-slate-700 mb-6">
            We use third-party STUN servers (Google, Cloudflare) to facilitate WebRTC connections. 
            These services do not store your video or audio data.
          </p>
          <p className="text-slate-700 mb-6">
            We also display an Adsterra-sponsored link and popunder advertisement. The popunder
            script loads only after age confirmation and is limited to one load per 60 minutes per
            browser. Adsterra and the destination of the sponsored link may collect technical
            information, such as your IP address and browser details, and may use cookies or similar
            technologies under their own privacy policies.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">6. Your Rights</h2>
          <p className="text-slate-700 mb-6">
            You have the right to access, correct, or delete your personal data. Contact us at 
            privacy@barfi.online for any privacy-related requests.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">7. Security</h2>
          <p className="text-slate-700 mb-6">
            We implement reasonable security measures to protect your data. However, no method of 
            transmission over the internet is 100% secure. Use at your own discretion.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">8. Children's Privacy</h2>
          <p className="text-slate-700 mb-6">
            Barfi is not intended for users under 18 years of age. We do not knowingly collect 
            personal information from minors. If you are a minor, please do not use this service.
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
