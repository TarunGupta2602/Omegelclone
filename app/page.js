import ChatPage from './components/ChatPage';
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
      <ChatPage />
    </>
  );
}
