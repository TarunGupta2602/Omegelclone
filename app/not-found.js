import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex-1 bg-slate-950 text-slate-100 flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="relative inline-block">
          <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500 rounded-full blur-2xl opacity-30 animate-pulse" />
          <h1 className="relative text-8xl sm:text-9xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-rose-400">
            404
          </h1>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Page Not Found
          </h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
            The page you are looking for doesn't exist. Start video chatting now!
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/chat"
            className="inline-block px-6 py-3.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-indigo-600 to-rose-600 hover:from-indigo-500 hover:to-rose-500 shadow-lg shadow-indigo-500/25 transition-all hover:scale-105"
          >
            Launch Video Chat
          </Link>
        </div>
      </div>
    </main>
  );
}
