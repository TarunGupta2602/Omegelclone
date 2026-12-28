import { SITE_NAME, SITE_URL } from '../../lib/constants';

export const metadata = {
  title: 'Privacy Policy - Barfi Random Video Chat',
  description: 'Privacy policy for Barfi random video chat, including WebRTC connection data, IP visibility, and data retention.',
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
  openGraph: {
    title: 'Privacy Policy - Barfi Random Video Chat',
    description: 'Privacy policy for Barfi random video chat, including WebRTC connection data, IP visibility, and data retention.',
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
    description: 'Privacy policy for Barfi random video chat, including WebRTC connection data, IP visibility, and data retention.',
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function PrivacyPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-8">Privacy Policy</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-sm text-slate-500 mb-8">Last updated: December 28, 2026</p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">1. Information We Collect</h2>
          <p className="text-slate-700 mb-4">
            The service processes technical information needed to load pages, signal matches, and
            establish calls. The hosting provider may also process request data under its own
            policies.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Your IP address and connection information reach the website and its hosting provider.</li>
            <li>
              Camera and microphone are accessed by your browser only after you grant permission;
              the app uses that media for the live call.
            </li>
            <li>
              A self-declared age confirmation is stored in your browser&apos;s local storage.
            </li>
            <li>
              Your self-reported gender and matching preference are saved in this browser and sent
              to the server for matchmaking while your socket session is active.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">2. Video & Audio Data</h2>
          <p className="text-slate-700 mb-4">
            Calls use WebRTC and may connect browsers directly. Barfi&apos;s application does not
            intentionally record or archive calls, but:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>The other participant receives your live audio and video and may record their screen.</li>
            <li>Text messages are relayed for the active chat and are not saved in an application database.</li>
            <li>
              Direct peer-to-peer connections can expose your public IP address to the other
              participant. Google and Cloudflare STUN services may also process connection data.
            </li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">3. Browser Storage and Sponsored Links</h2>
          <p className="text-slate-700 mb-6">
            We use browser local storage to remember your self-declared age confirmation and your
            gender and matching preference. You can remove these values by clearing Barfi&apos;s
            local storage in your browser. The site also has a sponsored external link; opening it
            takes you to a third-party website with its own data practices. Barfi does not load an
            automatic popunder ad.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">4. Data Retention</h2>
          <p className="text-slate-700 mb-6">
            The application has no database for chat messages, reports, or matchmaking selections.
            Matchmaking profiles and block state are held in server memory during the socket
            session; queued profiles are removed when a match is made, a session is stopped, or the
            connection ends. The session profile is cleared when you stop or disconnect. Hosting
            infrastructure may keep request logs according to its own configuration; we do not
            claim a specific retention period here.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">5. Third-Party Services</h2>
          <p className="text-slate-700 mb-6">
            Barfi uses public STUN servers and no TURN relay. Google and Cloudflare STUN services
            help browsers discover connection routes and may process network information such as IP addresses. The footer also contains a sponsored
            external link; the destination may collect information under its own privacy policy.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">6. Your Rights</h2>
          <p className="text-slate-700 mb-6">
            Privacy rights depend on your location and the data held by Barfi or its providers.
            Contact privacy@barfi.online with questions or requests; the application does not keep
            a database of chat messages or in-chat reports.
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
