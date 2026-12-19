'use client';

import Link from 'next/link';

export default function Navbar({ minimal = false }) {
  if (minimal) {
    return (
      <header className="nav-minimal fixed top-0 inset-x-0 z-50 border-b border-white/[0.06] bg-[#030712]/75 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link
            href="/chat"
            className="font-[family-name:var(--font-source-serif)] text-xl tracking-tight text-pink-400"
          >
            Barfi
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="nav-standard sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-pink-900/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <Link href="/chat" className="flex items-center gap-2.5 group min-w-0">
            <div className="flex flex-col min-w-0">
              <span className="font-[family-name:var(--font-source-serif)] text-xl sm:text-2xl tracking-tight text-pink-600 truncate">
                Barfi
              </span>
              <span className="hidden sm:block text-[10px] text-slate-500 tracking-[0.14em] uppercase font-semibold -mt-0.5 truncate">
                Random Video Chat
              </span>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            <Link href="/about" className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-pink-600 hover:bg-slate-50 transition-colors">
              About
            </Link>
            <Link href="/safety" className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-pink-600 hover:bg-slate-50 transition-colors">
              Safety
            </Link>
            <Link href="/contact" className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-pink-600 hover:bg-slate-50 transition-colors">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
