import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '../../../lib/constants';
import { blogPosts } from '../../../data/blogPosts';

function renderInlineLinks(text, lineIndex) {
  const linkPattern = /\[([^\]]+)\]\((\/[^)]+)\)/g;
  const parts = [];
  let cursor = 0;
  let match;
  let linkIndex = 0;

  while ((match = linkPattern.exec(text)) !== null) {
    const [markdown, label, href] = match;
    if (match.index > cursor) {
      parts.push(text.slice(cursor, match.index));
    }

    if (href.startsWith('//')) {
      parts.push(markdown);
    } else {
      parts.push(
        <Link key={`${lineIndex}-${linkIndex}`} href={href} className="text-pink-600 hover:underline">
          {label}
        </Link>,
      );
    }

    cursor = match.index + markdown.length;
    linkIndex += 1;
  }

  if (cursor < text.length) {
    parts.push(text.slice(cursor));
  }

  return parts.length > 0 ? parts : text;
}

function renderContent(content) {
  const lines = content.split('\n');
  const elements = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (line.startsWith('- ')) {
      const start = index;
      const items = [];
      while (index < lines.length && lines[index].startsWith('- ')) {
        items.push(lines[index].slice(2));
        index += 1;
      }
      elements.push(
        <ul key={`ul-${start}`} className="list-disc pl-6 mb-4 space-y-1">
          {items.map((item, itemIndex) => (
            <li key={itemIndex} className="text-slate-700">{renderInlineLinks(item, `${start}-${itemIndex}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const start = index;
      const items = [];
      while (index < lines.length && /^\d+\.\s/.test(lines[index])) {
        items.push(lines[index].replace(/^\d+\.\s/, ''));
        index += 1;
      }
      elements.push(
        <ol key={`ol-${start}`} className="list-decimal pl-6 mb-4 space-y-1">
          {items.map((item, itemIndex) => (
            <li key={itemIndex} className="text-slate-700">{renderInlineLinks(item, `${start}-${itemIndex}`)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    index += 1;
    if (line.startsWith('# ')) {
      elements.push(<h2 key={index} className="text-2xl font-bold text-slate-900 mt-8 mb-4">{line.slice(2)}</h2>);
    } else if (line.startsWith('## ')) {
      elements.push(<h3 key={index} className="text-xl font-semibold text-slate-900 mt-6 mb-3">{line.slice(3)}</h3>);
    } else if (line.startsWith('### ')) {
      elements.push(<h4 key={index} className="text-lg font-semibold text-slate-900 mt-4 mb-2">{line.slice(4)}</h4>);
    } else if (line.startsWith('**') && line.endsWith('**')) {
      elements.push(<strong key={index} className="font-semibold text-slate-900">{line.slice(2, -2)}</strong>);
    } else if (line.trim()) {
      elements.push(<p key={index} className="text-slate-700 mb-4">{renderInlineLinks(line, index)}</p>);
    }
  }

  return elements;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  
  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} - ${SITE_NAME}`,
    description: post.description,
    alternates: {
      canonical: `${SITE_URL}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${SITE_URL}/blog/${post.slug}`,
      siteName: SITE_NAME,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.dateModified || post.date,
      images: [
        {
          url: `${SITE_URL}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [`${SITE_URL}/og-image.jpg`],
    },
  };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <main className="flex-1 bg-white min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-8">Post Not Found</h1>
          <p className="text-slate-700">The blog post you&apos;re looking for doesn&apos;t exist.</p>
        </div>
      </main>
    );
  }

  const relatedPosts = (post.relatedSlugs || [])
    .map((relatedSlug) => blogPosts.find((item) => item.slug === relatedSlug))
    .filter(Boolean);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: `${SITE_URL}/og-image.jpg`,
    datePublished: post.date,
    dateModified: post.dateModified || post.date,
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <main className="flex-1 bg-white min-h-screen">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <span className="inline-block px-3 py-1 bg-pink-100 text-pink-700 text-sm font-medium rounded-full mb-4">
            {post.category}
          </span>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-slate-600">
            <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
            {post.dateModified && (
              <>
                <span>·</span>
                <span>
                  Updated{' '}
                  <time dateTime={post.dateModified}>
                    {new Date(post.dateModified).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </time>
                </span>
              </>
            )}
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
        </div>

        <div className="prose prose-lg max-w-none prose-pink">
          {renderContent(post.content)}
        </div>

        {relatedPosts.length > 0 && (
          <nav aria-labelledby="related-reading-title" className="mt-12 border-t border-slate-200 pt-8">
            <h2 id="related-reading-title" className="mb-4 text-xl font-semibold text-slate-900">
              Related reading
            </h2>
            <ul className="space-y-2">
              {relatedPosts.map((relatedPost) => (
                <li key={relatedPost.slug}>
                  <Link href={`/blog/${relatedPost.slug}`} className="text-pink-600 hover:underline">
                    {relatedPost.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="mt-12 pt-8 border-t border-slate-200">
          <Link href="/" className="inline-flex items-center text-pink-600 hover:text-pink-700 font-medium">
            ← Back to Barfi
          </Link>
        </div>
        </article>
      </main>
    </>
  );
}
