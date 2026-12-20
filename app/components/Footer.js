import Link from 'next/link';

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
          </div>
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-700">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" aria-hidden="true" />
            18+ Adults Only
          </p>
        </div>
      </div>
    </footer>
  );
}
