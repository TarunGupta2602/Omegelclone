import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '../../lib/constants';

export const metadata = {
  title: 'Blog - Barfi Random Video Chat',
  description: 'Read the latest articles about random video chat, safety tips, privacy, and online etiquette from the Barfi team.',
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    title: 'Blog - Barfi Random Video Chat',
    description: 'Read the latest articles about random video chat, safety tips, privacy, and online etiquette from the Barfi team.',
    url: `${SITE_URL}/blog`,
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Barfi - Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog - Barfi Random Video Chat',
    description: 'Read the latest articles about random video chat, safety tips, privacy, and online etiquette from the Barfi team.',
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

const blogPosts = [
  {
    slug: 'video-chat-safety-tips',
    title: 'Video Chat Safety Tips: How to Stay Safe Online',
    description: 'Essential safety tips for video chatting with strangers. Learn how to protect your privacy and stay safe while meeting new people online.',
    date: '2024-01-15',
  },
  {
    slug: 'webrtc-privacy-explained',
    title: 'WebRTC Privacy Explained: How Your Video Stays Private',
    description: 'Understand how WebRTC peer-to-peer technology works and why it keeps your video conversations private and secure.',
    date: '2024-01-10',
  },
  {
    slug: 'video-chat-etiquette',
    title: 'Video Chat Etiquette: Being a Good Online Conversationalist',
    description: 'Learn the dos and don\'ts of video chatting etiquette. How to be respectful, engaging, and considerate during random video calls.',
    date: '2024-01-05',
  },
  {
    slug: '18-plus-video-chat-tips',
    title: '18+ Video Chat Tips: Stay Safe While Meeting Adults Online',
    description: 'Essential tips for safe adult video chatting. Learn how to protect yourself, verify age, and have appropriate conversations on 18+ video chat platforms.',
    date: '2026-01-14',
  },
  {
    slug: 'video-call-safety-guide',
    title: 'Video Call Safety Guide: Protect Yourself While Chatting Online',
    description: 'Complete guide to staying safe on video calls. Learn about privacy settings, what to share, and how to handle uncomfortable situations during video chats.',
    date: '2026-01-13',
  },
  {
    slug: 'omegle-alternatives-2026',
    title: 'Best Omegle Alternatives 2026: Top Random Video Chat Sites',
    description: 'Discover the best Omegle alternatives in 2026. Compare features, safety, and user experience of top random video chat platforms including Barfi.',
    date: '2026-01-12',
  },
  {
    slug: 'free-video-chat-no-signup',
    title: 'Free Video Chat No Signup: Best Platforms for Instant Connections',
    description: 'Looking for free video chat without signup? Discover the best platforms that let you start chatting instantly without creating an account, including Barfi.',
    date: '2026-01-11',
  },
];

export default function BlogPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-8">Blog</h1>
        
        <p className="text-lg text-slate-700 mb-12">
          Tips, guides, and insights about random video chat, online safety, and digital privacy.
        </p>

        <div className="space-y-8">
          {blogPosts.map((post) => (
            <article key={post.slug} className="border-b border-slate-200 pb-8 last:border-0">
              <Link href={`/blog/${post.slug}`} className="group block">
                <h2 className="text-2xl font-semibold text-slate-900 mb-2 group-hover:text-pink-600 transition-colors">
                  {post.title}
                </h2>
                <p className="text-slate-600 mb-3">{post.description}</p>
                <time className="text-sm text-slate-500">{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
