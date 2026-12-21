import { SITE_NAME, SITE_URL } from '../../lib/constants';

export const metadata = {
  title: 'Safety Guidelines - Barfi Random Video Chat',
  description: 'Practical privacy and boundary-setting guidance for adults using Barfi random video chat.',
  alternates: {
    canonical: `${SITE_URL}/safety`,
  },
  openGraph: {
    title: 'Safety Guidelines - Barfi Random Video Chat',
    description: 'Practical privacy and boundary-setting guidance for adults using Barfi random video chat.',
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
    title: 'Safety Guidelines - Barfi Random Video Chat',
    description: 'Practical privacy and boundary-setting guidance for adults using Barfi random video chat.',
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
            Random video chat connects you with people you do not know. These suggestions can help you
            decide what to share and when to leave a conversation.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Protect Your Privacy</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Never share personal information (full name, address, phone number)</li>
            <li>            Don&apos;t share financial information or passwords</li>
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
            <li>Use Block &amp; Skip to leave the match and block the current peer for this connection</li>
            <li>The in-chat control does not submit a report or retain the selected reason</li>
            <li>Email safety@barfi.online to raise a concern</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Age Requirement</h2>
          <p className="text-slate-700 mb-6">
            Barfi is intended for adults 18 and older. Before starting a chat, users confirm their
            age themselves; this is not independent age verification. If you have an age-related
            concern, email safety@barfi.online.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Recording & Screenshots</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Do not record others without their consent</li>
            <li>Do not take screenshots without permission</li>
            <li>Be aware that others may record you - be cautious</li>
            <li>End the call if you suspect you are being recorded without consent</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Technical Safety</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Keep your browser and software updated</li>
            <li>Use a secure internet connection</li>
            <li>Be wary of links shared by strangers</li>
            <li>Don&apos;t download files from unknown sources</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">What the chat controls do</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Audio and video use WebRTC and connect peer-to-peer when possible</li>
            <li>The application does not record video or audio conversations</li>
            <li>Block &amp; Skip ends the current match and prevents an immediate rematch during this connection</li>
            <li>Block &amp; Skip only applies to the current socket connection; it does not create a report ticket or trigger moderation review</li>
          </ul>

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
