import { SITE_URL } from '../lib/constants';
import { blogPosts as posts } from '../data/blogPosts';

export default function sitemap() {
  const baseUrl = SITE_URL;
  const languageAlternates = {
    en: baseUrl,
    hi: `${baseUrl}/hi/random-video-chat`,
    'x-default': baseUrl,
  };

  const staticPages = [
    {
      url: baseUrl,
      changeFrequency: 'daily',
      priority: 1.0,
      alternates: { languages: languageAlternates },
    },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/privacy`, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/terms`, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/safety`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/faq`, changeFrequency: 'weekly', priority: 0.7 },
  ];

  const landingPages = [
    { url: `${baseUrl}/random-video-chat`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/free-video-call`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/omegle-alternative`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/random-video-chat-india`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/free-video-chat-with-strangers`, changeFrequency: 'weekly', priority: 0.9 },
  ];

  const blogIndex = [
    { url: `${baseUrl}/blog`, changeFrequency: 'daily', priority: 0.9 },
  ];

  const blogPosts = posts.map((post) => {
    const modified = post.dateModified || post.date;
    const entry = {
      url: `${baseUrl}/blog/${post.slug}`,
      changeFrequency: 'monthly',
      priority: 0.7,
    };

    if (modified) entry.lastModified = modified;
    return entry;
  });

  const hindiPages = [
    {
      url: `${baseUrl}/hi/random-video-chat`,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: { languages: languageAlternates },
    },
  ];

  return [...staticPages, ...landingPages, ...blogIndex, ...blogPosts, ...hindiPages];
}
