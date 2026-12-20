import Link from 'next/link';
import { blogPosts } from '../../data/blogPosts';

export default function Footer() {
  return (
    <footer className="border-t border-pink-900/10 bg-[var(--page-bg)] text-slate-600 py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Explore Barfi" className="grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="mb-3 text-sm font-semibold text-slate-800">Explore Barfi</h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-pink-600 transition-colors">Home</Link></li>
              <li><Link href="/chat" className="hover:text-pink-600 transition-colors">Start Video Chat</Link></li>
              <li><Link href="/random-video-chat" className="hover:text-pink-600 transition-colors">Random Video Chat</Link></li>
              <li><Link href="/video-chat-with-strangers" className="hover:text-pink-600 transition-colors">Video Chat with Strangers</Link></li>
              <li><Link href="/adult-video-chat" className="hover:text-pink-600 transition-colors">Adult Video Chat</Link></li>
              <li><Link href="/free-video-call" className="hover:text-pink-600 transition-colors">Free Video Call</Link></li>
              <li><Link href="/free-video-chat-with-strangers" className="hover:text-pink-600 transition-colors">Free Video Chat with Strangers</Link></li>
              <li><Link href="/omegle-alternative" className="hover:text-pink-600 transition-colors">Omegle Alternative</Link></li>
              <li><Link href="/random-video-chat-india" className="hover:text-pink-600 transition-colors">Random Video Chat India</Link></li>
              <li><Link href="/hi/random-video-chat" className="hover:text-pink-600 transition-colors">रैंडम वीडियो चैट (हिंदी)</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-sm font-semibold text-slate-800">Company &amp; Help</h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-pink-600 transition-colors">About</Link></li>
              <li><Link href="/safety" className="hover:text-pink-600 transition-colors">Safety</Link></li>
              <li><Link href="/faq" className="hover:text-pink-600 transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-pink-600 transition-colors">Contact</Link></li>
              <li><Link href="/blog" className="hover:text-pink-600 transition-colors">Blog</Link></li>
              <li><Link href="/privacy" className="hover:text-pink-600 transition-colors">Privacy</Link></li>
              <li><Link href="/terms" className="hover:text-pink-600 transition-colors">Terms</Link></li>
            </ul>
          </div>
        </nav>
        <nav aria-label="Blog articles" className="mt-8 border-t border-pink-900/10 pt-5">
          <p className="mb-3 text-center text-sm font-semibold text-slate-800">From the blog</p>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-slate-500">
            {blogPosts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="hover:text-pink-600 transition-colors">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-pink-900/10 pt-5 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Barfi. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href="https://asiaso.org/4/fc76015708740747d3e36e858e6d4075"
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="hover:text-pink-600 transition-colors"
            >
              Sponsored
            </a>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-700">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" aria-hidden="true" />
              18+ Adults Only
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
