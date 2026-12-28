import ChatPage from './components/ChatPage';
import Link from 'next/link';
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from '../lib/constants';

export const metadata = {
  title: 'Free Random Video Chat, No Signup or Subscription | Barfi',
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      'en': `${SITE_URL}/`,
      'hi': `${SITE_URL}/hi/random-video-chat`,
      'x-default': `${SITE_URL}/`,
    },
  },
  openGraph: {
    title: 'Free Random Video Chat, No Signup or Subscription | Barfi',
    description: SITE_DESCRIPTION,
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
    title: 'Free Random Video Chat, No Signup or Subscription | Barfi',
    description: SITE_DESCRIPTION,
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
      description: SITE_DESCRIPTION,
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
    answer: 'Yes. Barfi is free to use with no subscription or paid tier required. Optional sponsored links may appear.',
  },
  {
    question: 'Do I need an account or app?',
    answer: 'No. Barfi runs in your browser and does not require an account, email, or app download.',
  },
  {
    question: 'Who can use Barfi?',
    answer: 'Barfi is for users aged 18 and over. The age prompt is self-declaration, not independent verification.',
  },
  {
    question: 'Can I choose who I match with?',
    answer: 'You can choose a self-reported gender and matching preference. Matches must be mutually compatible, but you cannot choose a specific person or guarantee a match; identities are not verified.',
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
            Free · No signup · No subscription · 18+
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-slate-900">
            What is {SITE_NAME}?
          </h2>
          <p className="mb-8 leading-7">
            {SITE_NAME} is a free random video chat that connects people for spontaneous, one-to-one
            conversations in a web browser. Confirm that you are 18 or older, allow camera and
            microphone access, and start matching—there is no account, email, or app download.
            Matches are random, and you can leave or skip whenever you want.
          </p>

          <dl className="mb-12 grid gap-3 sm:grid-cols-2">
            {[
              ['Price', 'Free to use — no subscription or paid tier'],
              ['Signup', 'None — no login, account, or email'],
              ['Age', '18+ only'],
              ['Matching', 'Random one-to-one conversations'],
              ['App', 'No download — works in your browser'],
              ['Video storage', 'Barfi does not intentionally record calls; participants may record their screens'],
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
                Join the random video queue without creating an account. Barfi is intended for
                users 18+, but age is self-declared and is not independently verified. The service
                works in supported browsers on desktop and mobile.
                You can choose a self-reported gender preference, but identities are not verified
                and we cannot promise a particular person or location. Matching and call success
                depend on availability and network conditions.
                Use the controls to skip, end a chat, or open an email draft to report a concern.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-bold text-slate-900">
                How to start a video chat
              </h2>
              <ol className="list-decimal space-y-2 pl-6 leading-7 marker:font-semibold marker:text-teal-700">
                <li>Confirm that you are at least 18 years old.</li>
                <li>Choose your self-reported gender and matching preference.</li>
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
                The app does not intentionally record calls, but another participant may record
                their screen. Random video chat still means you may meet people you do not know, so avoid sharing personal details, be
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
              <Link href="/free-video-chat-with-strangers" className="font-medium text-teal-800 underline underline-offset-2">
                Free video chat with strangers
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
