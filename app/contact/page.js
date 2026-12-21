import Link from 'next/link';
import { SITE_NAME, SITE_URL, SUPPORT_EMAIL } from '../../lib/constants';

export const metadata = {
  title: 'Contact Us - Barfi Random Video Chat Support',
  description: 'Contact Barfi about support, safety concerns, or privacy inquiries.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: 'Contact Us - Barfi Random Video Chat Support',
    description: 'Contact Barfi about support, safety concerns, or privacy inquiries.',
    url: `${SITE_URL}/contact`,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Barfi - Contact Us',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us - Barfi Random Video Chat Support',
    description: 'Contact Barfi about support, safety concerns, or privacy inquiries.',
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function ContactPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-8">Contact Us</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-8">
            Have questions, feedback, or need support? We&apos;re here to help.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">General Support</h2>
          <p className="text-slate-700 mb-4">
            For general questions or technical issues:
          </p>
          <a 
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-block px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors mb-6"
          >
            {SUPPORT_EMAIL}
          </a>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Safety Concerns</h2>
          <p className="text-slate-700 mb-4">
            To contact us about safety concerns, harassment, or abuse, email:
          </p>
          <a 
            href="mailto:safety@barfi.online"
            className="inline-block px-6 py-3 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-colors mb-6"
          >
            safety@barfi.online
          </a>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Privacy Inquiries</h2>
          <p className="text-slate-700 mb-4">
            For privacy-related questions or data requests:
          </p>
          <a 
            href="mailto:privacy@barfi.online"
            className="inline-block px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors mb-6"
          >
            privacy@barfi.online
          </a>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Response Time</h2>
          <p className="text-slate-700 mb-6">
            Include &quot;URGENT&quot; in the subject line for urgent safety matters. We cannot guarantee
            a response time.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">What to Include</h2>
          <p className="text-slate-700 mb-4">When contacting us, please include:</p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Your email address for response</li>
            <li>A clear description of your issue or question</li>
            <li>Screenshots if applicable (for technical issues)</li>
            <li>An approximate time and any details you remember (for a specific incident)</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">FAQ</h2>
          <p className="text-slate-700 mb-4">
            Before contacting us, check our <Link href="/faq" className="text-pink-600 hover:underline">FAQ section</Link> for quick answers to common questions.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Business Inquiries</h2>
          <p className="text-slate-700">
            For business partnerships, press inquiries, or other professional matters, 
            please use the general support email with &quot;Business Inquiry&quot; in the subject line.
          </p>
        </div>
      </div>
    </main>
  );
}
