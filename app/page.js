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
          name: 'Is Barfi free to use?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, Barfi is completely free. No signup, no subscription, no hidden fees.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do I need to create an account?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No account required. Just confirm you are 18+, allow camera access, and start chatting.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is my video recorded or stored?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. We use WebRTC peer-to-peer technology. Your video connects directly to other users and is never recorded or stored on our servers.',
          },
        },
        {
          '@type': 'Question',
          name: 'What are the age requirements?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Barfi is strictly for adults 18 years and older. You must confirm your age before using the platform.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I use Barfi on mobile?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, Barfi works on desktop and mobile browsers that support WebRTC, including Chrome, Firefox, Safari, and Edge.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I report inappropriate behavior?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Use the report button during a chat or email safety@barfi.online. We take reports seriously and take action against violators.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is my IP address visible to others?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No, your IP address is not shared with other users. We only use it for connection routing and do not expose it to peers.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I skip to the next person?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, you can skip to the next person at any time using the Next button. No explanation needed.',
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
                Your safety matters. Here are some quick tips for a positive experience:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-6">
                <li>Never share personal information like your full name, address, or phone number</li>
                <li>Use a neutral background to avoid revealing your location</li>
                <li>End the conversation immediately if you feel uncomfortable</li>
                <li>Report users who violate our safety guidelines</li>
                <li>Remember that you can skip to the next person at any time</li>
              </ul>
              <p>
                For detailed safety information, visit our <Link href="/safety" className="text-pink-600 hover:underline">Safety Guidelines</Link> page.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-slate-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <details className="bg-white p-4 rounded-lg shadow-sm">
                <summary className="font-semibold text-slate-900 cursor-pointer">Is Barfi free to use?</summary>
                <p className="mt-2 text-slate-600">Yes, Barfi is completely free. No signup, no subscription, no hidden fees.</p>
              </details>
              <details className="bg-white p-4 rounded-lg shadow-sm">
                <summary className="font-semibold text-slate-900 cursor-pointer">Do I need to create an account?</summary>
                <p className="mt-2 text-slate-600">No account required. Just confirm you are 18+, allow camera access, and start chatting.</p>
              </details>
              <details className="bg-white p-4 rounded-lg shadow-sm">
                <summary className="font-semibold text-slate-900 cursor-pointer">Is my video recorded or stored?</summary>
                <p className="mt-2 text-slate-600">No. We use WebRTC peer-to-peer technology. Your video connects directly to other users and is never recorded or stored on our servers.</p>
              </details>
              <details className="bg-white p-4 rounded-lg shadow-sm">
                <summary className="font-semibold text-slate-900 cursor-pointer">What are the age requirements?</summary>
                <p className="mt-2 text-slate-600">Barfi is strictly for adults 18 years and older. You must confirm your age before using the platform.</p>
              </details>
              <details className="bg-white p-4 rounded-lg shadow-sm">
                <summary className="font-semibold text-slate-900 cursor-pointer">Can I use Barfi on mobile?</summary>
                <p className="mt-2 text-slate-600">Yes, Barfi works on desktop and mobile browsers that support WebRTC, including Chrome, Firefox, Safari, and Edge.</p>
              </details>
              <details className="bg-white p-4 rounded-lg shadow-sm">
                <summary className="font-semibold text-slate-900 cursor-pointer">How do I report inappropriate behavior?</summary>
                <p className="mt-2 text-slate-600">Use the report button during a chat or email safety@barfi.online. We take reports seriously and take action against violators.</p>
              </details>
              <details className="bg-white p-4 rounded-lg shadow-sm">
                <summary className="font-semibold text-slate-900 cursor-pointer">Is my IP address visible to others?</summary>
                <p className="mt-2 text-slate-600">No, your IP address is not shared with other users. We only use it for connection routing and do not expose it to peers.</p>
              </details>
              <details className="bg-white p-4 rounded-lg shadow-sm">
                <summary className="font-semibold text-slate-900 cursor-pointer">Can I skip to the next person?</summary>
                <p className="mt-2 text-slate-600">Yes, you can skip to the next person at any time using the Next button. No explanation needed.</p>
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
