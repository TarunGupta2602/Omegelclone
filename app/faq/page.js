import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '../../lib/constants';

export const metadata = {
  title: 'FAQ - Barfi Random Video Chat',
  description: 'Frequently asked questions about Barfi random video chat. Learn how it works, safety features, age requirements, and more.',
  alternates: {
    canonical: `${SITE_URL}/faq`,
  },
  openGraph: {
    title: 'FAQ - Barfi Random Video Chat',
    description: 'Frequently asked questions about Barfi random video chat. Learn how it works, safety features, age requirements, and more.',
    url: `${SITE_URL}/faq`,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Barfi - FAQ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAQ - Barfi Random Video Chat',
    description: 'Frequently asked questions about Barfi random video chat. Learn how it works, safety features, age requirements, and more.',
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is Barfi free to use?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, Barfi is completely free. There are no subscription fees, no hidden charges, and no premium tiers. You can use all features without paying anything.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I need to create an account?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No account is required. Confirm you are 18 or older, allow camera and microphone access in your browser, and start chatting. No registration is needed.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is my video recorded or stored?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Barfi does not record, store, or archive video conversations on its servers. Video and audio connect directly to other users when possible using WebRTC peer-to-peer technology.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the age requirements?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Barfi is strictly for adults 18 years and older. You must confirm your age before using the platform. Minors are prohibited.',
      },
    },
  ],
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />
      <main className="flex-1 bg-white min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl font-bold text-pink-600 mb-8">Frequently Asked Questions</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-8">
            Find answers to common questions about Barfi random video chat. Can&apos;t find what you&apos;re looking for?
            Visit our <Link href="/contact" className="text-pink-600 hover:underline">Contact page</Link> to reach us.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Getting Started</h2>
          
          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Is Barfi free to use?</summary>
            <p className="mt-2 text-slate-600">
              Yes, Barfi is completely free. There are no subscription fees, no hidden charges, and no premium tiers. 
              You can use all features without paying anything.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Do I need to create an account?</summary>
            <p className="mt-2 text-slate-600">
              No account is required. Simply confirm you are 18+, allow camera and microphone access in your browser, 
              and start chatting. No registration, no passwords, no hassle.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">What do I need to use Barfi?</summary>
            <p className="mt-2 text-slate-600">
              You need a device with a camera and microphone (desktop, laptop, tablet, or smartphone), a modern web browser 
              that supports WebRTC (Chrome, Firefox, Safari, Edge), and a stable internet connection.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Can I use Barfi on my phone?</summary>
            <p className="mt-2 text-slate-600">
              Yes, Barfi works on mobile browsers. For the best experience, use Chrome or Safari on your smartphone or tablet. 
              Make sure you have a good internet connection for smooth video quality.
            </p>
          </details>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Privacy & Security</h2>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Is my video recorded or stored?</summary>
            <p className="mt-2 text-slate-600">
              No. We use WebRTC peer-to-peer technology, which means your video and audio connect directly to other users 
              when possible. We do not record, store, or archive video conversations on our servers.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Is my IP address visible to other users?</summary>
            <p className="mt-2 text-slate-600">
              No, your IP address is not shared with other users. We only use IP addresses for connection routing and 
              technical purposes. Your peers cannot see your IP address or location.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Can others record me?</summary>
            <p className="mt-2 text-slate-600">
              While we cannot control what other users do on their devices, recording others without consent is against 
              our terms of service. If you suspect you&apos;re being recorded without consent, report the user immediately.
            </p>
          </details>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Safety & Rules</h2>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">What are the age requirements?</summary>
            <p className="mt-2 text-slate-600">
              Barfi is strictly for adults 18 years and older. You must confirm your age before using the platform. 
              Minors are prohibited, and anyone appearing underage should be reported immediately.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">What content is allowed?</summary>
            <p className="mt-2 text-slate-600">
              Nudity and sexual content are strictly prohibited. Harassment, hate speech, threats, and illegal behavior 
              are not allowed. Be respectful to others and follow our <Link href="/terms" className="text-pink-600 hover:underline">Terms of Service</Link>.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">How do I report inappropriate behavior?</summary>
            <p className="mt-2 text-slate-600">
              Use the report button during a chat to flag a user for review. For serious issues, email safety@barfi.online 
              with details about the incident. We investigate all reports and take action against violators.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Can I block someone?</summary>
            <p className="mt-2 text-slate-600">
              Yes, you can skip to the next person at any time using the Next button. If someone makes you uncomfortable, 
              simply skip them. For serious issues, use the report feature.
            </p>
          </details>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Technical Issues</h2>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Why is my video not working?</summary>
            <p className="mt-2 text-slate-600">
              Make sure you&apos;ve granted camera and microphone permissions in your browser. Check that no other application
              is using your camera. Try refreshing the page or switching to a different browser.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Why is the connection poor?</summary>
            <p className="mt-2 text-slate-600">
              Video quality depends on your internet connection. Close other applications that use bandwidth, move closer 
              to your Wi-Fi router, or try a wired connection if possible. Both users&apos; connections affect the call quality.
            </p>
          </details>

          <details className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">Why can&apos;t I find a match?</summary>
            <p className="mt-2 text-slate-600">
              If you&apos;re waiting longer than usual, it may be due to low user activity in your region or time of day.
              Try again later. The matching system pairs users randomly, so wait times can vary.
            </p>
          </details>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Still Have Questions?</h2>
          <p className="text-slate-700 mb-4">
            If you couldn&apos;t find the answer you&apos;re looking for, please reach out to us:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700">
            <li>General questions: <a href="mailto:support@barfi.online" className="text-pink-600 hover:underline">support@barfi.online</a></li>
            <li>Safety concerns: <a href="mailto:safety@barfi.online" className="text-pink-600 hover:underline">safety@barfi.online</a></li>
            <li>Privacy inquiries: <a href="mailto:privacy@barfi.online" className="text-pink-600 hover:underline">privacy@barfi.online</a></li>
          </ul>
        </div>
        </div>
      </main>
    </>
  );
}
