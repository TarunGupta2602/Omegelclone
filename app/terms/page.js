import { SITE_NAME, SITE_URL } from '../../lib/constants';

export const metadata = {
  title: 'Terms of Service - Barfi Random Video Chat',
  description: 'Terms of service for Barfi random video chat. Rules and guidelines for using our platform safely and responsibly.',
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
  openGraph: {
    title: 'Terms of Service - Barfi Random Video Chat',
    description: 'Terms of service for Barfi random video chat. Rules and guidelines for using our platform safely and responsibly.',
    url: `${SITE_URL}/terms`,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Barfi - Terms of Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Service - Barfi Random Video Chat',
    description: 'Terms of service for Barfi random video chat. Rules and guidelines for using our platform safely and responsibly.',
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function TermsPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-8">Terms of Service</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-sm text-slate-500 mb-8">Last updated: December 24, 2026</p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">1. Acceptance of Terms</h2>
          <p className="text-slate-700 mb-6">
            By accessing and using Barfi, you agree to be bound by these Terms of Service. 
            If you do not agree to these terms, please do not use our service.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">2. Age Requirement</h2>
          <p className="text-slate-700 mb-6">
            Barfi is intended only for people aged 18 or older. The site asks you to self-confirm
            your age; it does not independently verify your identity or age. Minors must not use
            the service.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">3. Acceptable Use</h2>
          <p className="text-slate-700 mb-4">You agree to use Barfi for lawful purposes only. You must not:</p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Engage in harassment, abuse, or threatening behavior</li>
            <li>Show or share nudity or sexual content</li>
            <li>Record or distribute video conversations without consent</li>
            <li>Impersonate others or use fake identities</li>
            <li>Share personal information of others</li>
            <li>Violate any applicable laws or regulations</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">4. User Conduct</h2>
          <p className="text-slate-700 mb-6">
            Be respectful to other users. Harassment, hate speech, threats, and inappropriate
            behavior are not allowed. The current service can end a match, but does not provide a
            persistent account-based ban system or guarantee active moderation.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">5. Content & Recording</h2>
          <p className="text-slate-700 mb-6">
            You may not record or screenshot video conversations without the explicit consent 
            of all participants. Sharing recorded content without consent is prohibited.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">6. Privacy</h2>
          <p className="text-slate-700 mb-6">
            Your use of Barfi is also governed by our Privacy Policy. Please review it to 
            understand how we handle your data.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">7. Disclaimer of Warranties</h2>
          <p className="text-slate-700 mb-6">
            Barfi is provided "as is" without warranties of any kind. We do not guarantee 
            uninterrupted service or error-free operation.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">8. Limitation of Liability</h2>
          <p className="text-slate-700 mb-6">
            Barfi shall not be liable for any indirect, incidental, or consequential damages 
            arising from your use of the service.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">9. Termination</h2>
          <p className="text-slate-700 mb-6">
            We reserve the right to terminate or suspend your access to Barfi at any time, 
            with or without cause, with or without notice.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">10. Reporting</h2>
          <p className="text-slate-700 mb-6">
            The in-chat Report option opens an email draft; Barfi receives a report only if you
            send that email. Block &amp; Skip ends the current match and is not a permanent ban.
            You may also contact safety@barfi.online directly.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">11. Changes to Terms</h2>
          <p className="text-slate-700 mb-6">
            We may modify these terms at any time. Continued use of the service constitutes 
            acceptance of updated terms.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">12. Contact</h2>
          <p className="text-slate-700">
            For questions about these terms, contact us at{' '}
            <a href="mailto:support@barfi.online" className="text-pink-600 hover:underline">
              support@barfi.online
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
