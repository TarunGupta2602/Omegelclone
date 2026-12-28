import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '../../lib/constants';
import { blogPosts } from '../../data/blogPosts';

export const metadata = {
  title: 'Random Video Chat Guides: Safety, Privacy & Tips | Barfi',
  description: 'Practical guides to random video chat, online safety, privacy, WebRTC, camera troubleshooting, mobile networks, and better conversations.',
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    title: 'Random Video Chat Guides: Safety, Privacy & Tips | Barfi',
    description: 'Practical guides to random video chat, online safety, privacy, WebRTC, camera troubleshooting, mobile networks, and better conversations.',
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
    title: 'Random Video Chat Guides: Safety, Privacy & Tips | Barfi',
    description: 'Practical guides to random video chat, online safety, privacy, WebRTC, camera troubleshooting, mobile networks, and better conversations.',
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function BlogPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-8">Random Video Chat Guides</h1>
        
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
