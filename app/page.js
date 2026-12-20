import Link from 'next/link';
import { SITE_URL, SITE_NAME } from '../lib/constants';

export const metadata = {
  title: 'Barfi – Free Random Video Chat with Strangers (No Signup)',
  description: 'Barfi is a free random video chat platform. Connect with strangers instantly through 1-on-1 webcam calls. No signup required. Adults 18+ only.',
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      'en': `${SITE_URL}/`,
      'hi': `${SITE_URL}/hi/random-video-chat`,
      'x-default': `${SITE_URL}/`,
    },
  },
  openGraph: {
    title: 'Barfi – Free Random Video Chat with Strangers (No Signup)',
    description: 'Barfi is a free random video chat platform. Connect with strangers instantly through 1-on-1 webcam calls. No signup required. Adults 18+ only.',
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Barfi - Free Random Video Chat',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Barfi – Free Random Video Chat with Strangers (No Signup)',
    description: 'Barfi is a free random video chat platform. Connect with strangers instantly through 1-on-1 webcam calls. No signup required. Adults 18+ only.',
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: SITE_NAME,
      url: SITE_URL,
      description: 'Barfi is a free random video chat platform. Connect with strangers instantly through 1-on-1 webcam calls. No signup required. Adults 18+ only.',
      applicationCategory: 'SocialNetworkingApplication',
      operatingSystem: 'Web Browser',
      browserRequirements: 'Requires JavaScript and WebRTC support',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      audience: {
        '@type': 'PeopleAudience',
        requiredMinAge: 18,
      },
    },
    {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/og-image.jpg`,
      description: 'Free random video chat platform for adults 18+',
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'support@barfi.online',
        contactType: 'customer service',
        availableLanguage: 'English',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How do I get my first match?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Confirm that you are 18 or older, allow camera and microphone access in your browser, then join the matching queue.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I choose the region of my match?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Matching is random and Barfi does not offer a location filter.',
          },
        },
        {
          '@type': 'Question',
          name: 'What should I check if my camera does not start?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Check that your browser has camera permission for Barfi and that another application is not using the camera.',
          },
        },
        {
          '@type': 'Question',
          name: 'How can I leave a conversation?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Use the in-chat next or end control whenever you want to stop a conversation.',
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="flex-1 bg-white">
        <section className="relative bg-gradient-to-br from-pink-50 to-rose-100 py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-pink-600 mb-6">
              Free Random Video Chat with Strangers
            </h1>
            <p className="text-xl text-slate-700 mb-8 max-w-2xl mx-auto">
              Connect instantly with people from around the world through 1-on-1 video calls. No signup, no waiting, just click and chat.
            </p>
            <Link
              href="/chat"
              className="inline-block px-8 py-4 bg-pink-600 text-white rounded-xl font-semibold hover:bg-pink-700 transition-colors text-lg"
            >
              Start Chatting
            </Link>
            <p className="text-sm text-slate-500 mt-4">18+ Adults Only</p>
          </div>
        </section>

        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">How It Works</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 text-pink-600 font-bold text-xl">1</div>
                <h3 className="font-semibold text-slate-900 mb-2">Confirm Age</h3>
                <p className="text-slate-600 text-sm">Verify you are 18+ before entering</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 text-pink-600 font-bold text-xl">2</div>
                <h3 className="font-semibold text-slate-900 mb-2">Allow Camera</h3>
                <p className="text-slate-600 text-sm">Grant browser permission for camera and mic</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 text-pink-600 font-bold text-xl">3</div>
                <h3 className="font-semibold text-slate-900 mb-2">Start Matching</h3>
                <p className="text-slate-600 text-sm">Click start and we find you a random match</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 text-pink-600 font-bold text-xl">4</div>
                <h3 className="font-semibold text-slate-900 mb-2">Chat or Skip</h3>
                <p className="text-slate-600 text-sm">Talk as long as you want, or skip to next</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-slate-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Why Choose Barfi</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-3">No Signup Required</h3>
                <p className="text-slate-600">Jump straight into video chat without creating an account. No forms, no passwords, no hassle.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-3">Peer-to-Peer Privacy</h3>
                <p className="text-slate-600">WebRTC technology connects you directly. Your video is never recorded or stored on our servers.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-3">Works Everywhere</h3>
                <p className="text-slate-600">Use Barfi on desktop, tablet, or mobile. Compatible with all modern browsers including Safari and Chrome.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Stay Safe While Chatting</h2>
            <div className="prose prose-lg max-w-none text-slate-700">
              <p className="mb-6">
                Before you connect, check what your camera can reveal beyond your face: names on mail, screens, badges, and recognizable views can identify you. Keep the first conversation low on personal detail, and leave whenever it stops feeling comfortable.
              </p>
              <p>
                If a match ignores your boundaries, end the call; use the in-chat report control for behavior that breaks the rules. Our <Link href="/safety" className="text-pink-600 hover:underline">Safety Guidelines</Link> explain how to respond.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-slate-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <details className="bg-white p-4 rounded-lg shadow-sm">
                <summary className="font-semibold text-slate-900 cursor-pointer">How do I get my first match?</summary>
                <p className="mt-2 text-slate-600">Confirm that you are 18 or older, allow camera and microphone access in your browser, then join the matching queue.</p>
              </details>
              <details className="bg-white p-4 rounded-lg shadow-sm">
                <summary className="font-semibold text-slate-900 cursor-pointer">Can I choose the region of my match?</summary>
                <p className="mt-2 text-slate-600">No. Matching is random and Barfi does not offer a location filter.</p>
              </details>
              <details className="bg-white p-4 rounded-lg shadow-sm">
                <summary className="font-semibold text-slate-900 cursor-pointer">What should I check if my camera does not start?</summary>
                <p className="mt-2 text-slate-600">Check that your browser has camera permission for Barfi and that another application is not using the camera.</p>
              </details>
              <details className="bg-white p-4 rounded-lg shadow-sm">
                <summary className="font-semibold text-slate-900 cursor-pointer">How can I leave a conversation?</summary>
                <p className="mt-2 text-slate-600">Use the in-chat next or end control whenever you want to stop a conversation.</p>
              </details>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-gradient-to-br from-pink-50 to-rose-100 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Ready to Meet Someone New?</h2>
            <p className="text-xl text-slate-700 mb-8">
              Join thousands of people chatting right now. It only takes a click.
            </p>
            <Link
              href="/chat"
              className="inline-block px-8 py-4 bg-pink-600 text-white rounded-xl font-semibold hover:bg-pink-700 transition-colors text-lg"
            >
              Start Chatting Now
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
