import ChatPage from './components/ChatPage';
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
      '@id': `${SITE_URL}/#app`,
      name: SITE_NAME,
      url: SITE_URL,
      description: 'Barfi is a free random video chat platform. Connect with strangers instantly through 1-on-1 webcam calls. No signup required. Adults 18+ only.',
      provider: { '@id': `${SITE_URL}/#organization` },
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
  ],
};

const homepageFaqs = [
  {
    question: 'Is Barfi free to use?',
    answer: 'Yes. Barfi is free to use, with no subscription or payment required.',
  },
  {
    question: 'Do I need an account or app?',
    answer: 'No. Barfi runs in your browser and does not require an account, email, or app download.',
  },
  {
    question: 'Who can use Barfi?',
    answer: 'Barfi is only for adults aged 18 and over. Users must confirm their age before starting a chat.',
  },
  {
    question: 'Can I choose who I match with?',
    answer: 'No. Matching is random, so you cannot select a specific person or guarantee who you will meet. You can skip a match at any time.',
  },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homepageFaqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />
      <ChatPage />
      <section className="bg-white text-slate-700">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
            Free · No signup · 18+
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-slate-900">
            What is {SITE_NAME}?
          </h2>
          <p className="mb-8 leading-7">
            {SITE_NAME} is a free random video chat that connects adults for spontaneous, one-to-one
            conversations in a web browser. Confirm that you are 18 or older, allow camera and
            microphone access, and start matching—there is no account, email, or app download.
            Matches are random, and you can leave or skip whenever you want.
          </p>

          <dl className="mb-12 grid gap-3 sm:grid-cols-2">
            {[
              ['Price', 'Free to use — no subscription'],
              ['Signup', 'None — no account or email'],
              ['Age', 'Adults 18+ only'],
              ['Matching', 'Random one-to-one conversations'],
              ['App', 'No download — works in your browser'],
              ['Video storage', 'We do not record or archive video chats'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-slate-200 p-4">
                <dt className="mb-1 text-xs font-bold uppercase tracking-wide text-teal-700">
                  {label}
                </dt>
                <dd className="font-medium text-slate-800">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="space-y-10">
            <section>
              <h2 className="mb-3 text-2xl font-bold text-slate-900">
                Free random video chat — no signup
              </h2>
              <p className="leading-7">
                Start a live video conversation with a randomly matched adult without creating a
                profile. Barfi is designed for quick browser-based chats on desktop and mobile.
                Because matching is random, we cannot promise a particular person, gender, or
                location. Use the controls to skip, end a chat, or report a concern.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-bold text-slate-900">
                How to start a video chat
              </h2>
              <ol className="list-decimal space-y-2 pl-6 leading-7 marker:font-semibold marker:text-teal-700">
                <li>Confirm that you are at least 18 years old.</li>
                <li>Allow camera and microphone access in your browser.</li>
                <li>Select Start Matching to join the random match queue.</li>
                <li>Continue the conversation, skip to another match, or end the chat at any time.</li>
              </ol>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-bold text-slate-900">
                Privacy and safety
              </h2>
              <p className="leading-7">
                Video conversations are not recorded or archived by Barfi. Random video chat still
                means you may meet people you do not know, so avoid sharing personal details, be
                respectful, and leave or report a chat if something feels wrong. Read our{' '}
                <Link href="/safety" className="font-medium text-teal-800 underline underline-offset-2">
                  safety guidelines
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="font-medium text-teal-800 underline underline-offset-2">
                  privacy policy
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-bold text-slate-900">
                Frequently asked questions
              </h2>
              <div className="space-y-5">
                {homepageFaqs.map(({ question, answer }) => (
                  <div key={question}>
                    <h3 className="mb-1 font-semibold text-slate-900">{question}</h3>
                    <p className="leading-7">{answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <nav aria-label="More video chat information" className="flex flex-wrap gap-x-5 gap-y-2">
              <Link href="/random-video-chat" className="font-medium text-teal-800 underline underline-offset-2">
                Random video chat
              </Link>
              <Link href="/video-chat-with-strangers" className="font-medium text-teal-800 underline underline-offset-2">
                Video chat with strangers
              </Link>
              <Link href="/omegle-alternative" className="font-medium text-teal-800 underline underline-offset-2">
                Omegle alternative
              </Link>
              <Link href="/faq" className="font-medium text-teal-800 underline underline-offset-2">
                All FAQs
              </Link>
            </nav>
          </div>
        </div>
      </section>
    </>
  );
}
