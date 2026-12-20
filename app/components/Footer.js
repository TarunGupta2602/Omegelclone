import Link from 'next/link';
import { blogPosts } from '../../data/blogPosts';

export default function Footer() {
  return (
    <footer className="border-t border-pink-900/10 bg-[var(--page-bg)] text-slate-600 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Barfi. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-pink-600 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-pink-600 transition-colors">
              Terms
            </Link>
            <Link href="/safety" className="hover:text-pink-600 transition-colors">
              Safety
            </Link>
            <Link href="/faq" className="hover:text-pink-600 transition-colors">
              FAQ
            </Link>
            <Link href="/blog" className="hover:text-pink-600 transition-colors">
              Blog
            </Link>
            <a
              href="https://asiaso.org/4/fc76015708740747d3e36e858e6d4075"
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="hover:text-pink-600 transition-colors"
            >
              Sponsored
            </a>
          </div>
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-700">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" aria-hidden="true" />
            18+ Adults Only
          </p>
        </div>
        <nav aria-label="Blog articles" className="mt-6 border-t border-pink-900/10 pt-5">
          <p className="mb-3 text-center text-xs font-semibold text-slate-500">From the blog</p>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-slate-500">
            {blogPosts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="hover:text-pink-600 transition-colors">
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
