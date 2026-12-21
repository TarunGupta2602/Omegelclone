import { SITE_URL } from '../lib/constants';
import { blogPosts as posts } from '../data/blogPosts';

export default function sitemap() {
  const baseUrl = SITE_URL;

  const staticPages = [
    { url: baseUrl, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/privacy`, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/terms`, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/safety`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/faq`, changeFrequency: 'monthly', priority: 0.6 },
  ];

  const landingPages = [
    {
      url: `${baseUrl}/random-video-chat`,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: {
          en: `${baseUrl}/random-video-chat`,
          hi: `${baseUrl}/hi/random-video-chat`,
          de: `${baseUrl}/de/random-video-chat`,
          'x-default': `${baseUrl}/random-video-chat`,
        },
      },
    },
    { url: `${baseUrl}/omegle-alternative`, changeFrequency: 'daily', priority: 0.9 },
  ];

  const blogIndex = [
    { url: `${baseUrl}/blog`, changeFrequency: 'weekly', priority: 0.7 },
  ];

  const blogPosts = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const hindiPages = [
    {
      url: `${baseUrl}/hi/random-video-chat`,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/random-video-chat`,
          hi: `${baseUrl}/hi/random-video-chat`,
          de: `${baseUrl}/de/random-video-chat`,
          'x-default': `${baseUrl}/random-video-chat`,
        },
      },
    },
  ];

  const germanPages = [
    {
      url: `${baseUrl}/de/random-video-chat`,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/random-video-chat`,
          hi: `${baseUrl}/hi/random-video-chat`,
          de: `${baseUrl}/de/random-video-chat`,
          'x-default': `${baseUrl}/random-video-chat`,
        },
      },
    },
  ];

  return [...staticPages, ...landingPages, ...blogIndex, ...blogPosts, ...hindiPages, ...germanPages];
}
