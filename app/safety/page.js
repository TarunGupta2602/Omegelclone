import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '../../lib/constants';

export const metadata = {
  title: 'Video Chat Safety Guide: Risks, Privacy & Reporting | Barfi',
  description: "Understand random video chat risks, protect your privacy, and learn what Barfi's report and block controls can and cannot do.",
  alternates: {
    canonical: `${SITE_URL}/safety`,
  },
  openGraph: {
    title: 'Video Chat Safety Guide: Risks, Privacy & Reporting | Barfi',
    description: "Understand random video chat risks, protect your privacy, and learn what Barfi's report and block controls can and cannot do.",
    url: `${SITE_URL}/safety`,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Barfi - Safety Guidelines',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Video Chat Safety Guide: Risks, Privacy & Reporting | Barfi',
    description: "Understand random video chat risks, protect your privacy, and learn what Barfi's report and block controls can and cannot do.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function SafetyPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-8">Safety Guidelines</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-8">
            Random video chat has risks. These tips can help, but Barfi cannot verify every user or
            guarantee that every interaction is safe.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Protect Your Privacy</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Never share personal information (full name, address, phone number)</li>
            <li>Don&apos;t share financial information or passwords</li>
            <li>Be cautious about sharing social media profiles</li>
            <li>Use a neutral background to avoid revealing your location</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Be Respectful</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Treat others with respect and kindness</li>
            <li>Nudity and sexual content are strictly prohibited</li>
            <li>Respect boundaries - if someone says no, respect it</li>
            <li>Avoid harassment, hate speech, or offensive language</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Trust Your Instincts</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>If something feels wrong, end the conversation</li>
            <li>Use the &quot;Next&quot; button to skip uncomfortable matches</li>
            <li>Don&apos;t feel obligated to continue any conversation</li>
            <li>Leave if you feel pressured or uncomfortable</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Report Inappropriate Behavior</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>In chat, use Report to open an email draft with the reason and details you provide. Send it to deliver your report.</li>
            <li>Block &amp; Skip ends the current match; it is not a permanent ban and reconnecting may allow another match.</li>
            <li>For safety concerns, you can also email safety@barfi.online directly.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Age Requirement</h2>
          <p className="text-slate-700 mb-6">
            Barfi is for users aged 18 and older. The age prompt is self-declaration,
            not independent age verification. If someone appears underage, end the chat and email
            safety@barfi.online; the site cannot confirm another user&apos;s age.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Recording & Screenshots</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Do not record others without their consent</li>
            <li>Do not take screenshots without permission</li>
            <li>Be aware that others may record you - be cautious</li>
            <li>Report if you suspect you&apos;re being recorded without consent</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Technical Safety</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Keep your browser and software updated</li>
            <li>Use a secure internet connection</li>
            <li>Be wary of links shared by strangers</li>
            <li>Don&apos;t download files from unknown sources</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">What We Do</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>
              Calls may use direct peer-to-peer connections, which can expose your public IP address
              to the other participant. See our <Link href="/privacy" className="text-pink-600 hover:underline">Privacy Policy</Link> for details.
            </li>
            <li>The app does not intentionally record or archive video, but participants can record their own screens.</li>
            <li>Block &amp; Skip ends a match. Email reports are received only if you send the email draft.</li>
            <li>There is no in-chat moderation queue or persistent user-ban system.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">What Barfi is not</h2>
          <p className="text-slate-700 mb-6">
            Barfi is not an identity-verification or emergency-response service. It does not
            guarantee that every participant meets the age requirement, that every report is reviewed in real
            time, or that a call is anonymous. The age prompt is self-declared; Report opens an
            email draft that must be sent; and Block &amp; Skip ends the current match without
            creating a permanent ban. Do not rely on these controls instead of your own judgment.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Emergency Situations</h2>
          <p className="text-slate-700 mb-6">
            If you experience serious threats, illegal behavior, or feel you are in immediate danger, 
            contact local law enforcement. Barfi is not a substitute for emergency services.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Contact Us</h2>
          <p className="text-slate-700">
            For safety concerns, email us at{' '}
            <a href="mailto:safety@barfi.online" className="text-pink-600 hover:underline">
              safety@barfi.online
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
