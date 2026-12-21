/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/community-guidelines',
        destination: '/safety',
        statusCode: 301,
      },
      {
        source: '/de/random-video-chat',
        destination: '/de',
        statusCode: 301,
      },
      // Gendered chat aliases -> the general random video chat page
      {
        source: '/video-chat-with-girls',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/girls-video-chat',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      // Omegle alternative pages -> /omegle-alternative
      {
        source: '/omegle-alternative-india',
        destination: '/omegle-alternative',
        statusCode: 301,
      },
      {
        source: '/omegle-alternative-usa',
        destination: '/omegle-alternative',
        statusCode: 301,
      },
      {
        source: '/omegle-alternative-uk',
        destination: '/omegle-alternative',
        statusCode: 301,
      },
      {
        source: '/omegle-alternative-canada',
        destination: '/omegle-alternative',
        statusCode: 301,
      },
      {
        source: '/ometv-alternative',
        destination: '/omegle-alternative',
        statusCode: 301,
      },
      {
        source: '/chatroulette-alternative',
        destination: '/omegle-alternative',
        statusCode: 301,
      },
      {
        source: '/emerald-chat-alternative',
        destination: '/omegle-alternative',
        statusCode: 301,
      },
      {
        source: '/omegle-alternatives',
        destination: '/omegle-alternative',
        statusCode: 301,
      },
      {
        source: '/omegle-free',
        destination: '/omegle-alternative',
        statusCode: 301,
      },
      // Retired overlapping chat pages -> /random-video-chat
      {
        source: '/hot-video-chat',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/dirty-talk-video-chat',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/omegle-adult',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/omegle-18',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/nsfw-video-chat',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/free-adult-video-chat',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/video-chat-18',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      // No-signup aliases -> /random-video-chat
      {
        source: '/anonymous-video-chat',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      // General random chat pages -> /random-video-chat
      {
        source: '/video-chat-with-strangers',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/free-video-chat-with-strangers',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/free-video-call',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/adult-video-chat',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/random-video-chat-india',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/talk-to-strangers',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/live-video-chat',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/free-webcam-chat',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/late-night-video-chat',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/meet-people-online',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/random-cam-chat',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/random-video-call',
        destination: '/random-video-chat',
        statusCode: 301,
      },
      {
        source: '/videochat',
        destination: '/random-video-chat',
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/sitemap.xml',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' },
          { key: 'Content-Type', value: 'application/xml; charset=utf-8' },
        ],
      },
      {
        source: '/blog/covers/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/blog/:slug/opengraph-image',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(self), microphone=(self), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
