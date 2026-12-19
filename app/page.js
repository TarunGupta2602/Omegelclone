import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-50 to-rose-100">
      <h1 className="text-5xl font-bold text-pink-600 mb-4">Barfi</h1>
      <p className="text-xl text-slate-700 mb-8">Random Video Chat</p>
      <Link
        href="/chat"
        className="px-8 py-4 bg-pink-600 text-white rounded-xl font-semibold hover:bg-pink-700 transition-colors"
      >
        Start Chatting
      </Link>
    </div>
  );
}
