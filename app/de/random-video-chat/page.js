import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '../../../lib/constants';

const description =
  'Kostenloser zufälliger Videochat, der für Erwachsene ab 18 Jahren bestimmt ist. Ohne Konto im Browser; eine Zuordnung erfolgt nur, wenn andere Teilnehmende verfügbar sind.';

export const metadata = {
  title: `Zufälliger Videochat mit Fremden | ${SITE_NAME}`,
  description,
  alternates: {
    canonical: `${SITE_URL}/de/random-video-chat`,
    languages: {
      en: `${SITE_URL}/random-video-chat`,
      hi: `${SITE_URL}/hi/random-video-chat`,
      de: `${SITE_URL}/de/random-video-chat`,
      'x-default': `${SITE_URL}/random-video-chat`,
    },
  },
  openGraph: {
    title: `Zufälliger Videochat mit Fremden | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/de/random-video-chat`,
    siteName: SITE_NAME,
    locale: 'de_DE',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Barfi – Zufälliger Videochat',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Zufälliger Videochat mit Fremden | ${SITE_NAME}`,
    description,
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function GermanRandomVideoChatPage() {
  return (
    <main lang="de" className="flex-1 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-6">
          Zufälliger Videochat mit neuen Menschen
        </h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-8">
            Barfi ist für Erwachsene ab 18 Jahren bestimmt. Das Alter wird selbst bestätigt und
            nicht unabhängig überprüft. Im Browser können Sie zufällige 1-zu-1-Videochats starten,
            wenn andere Teilnehmende verfügbar sind. Ein Konto ist nicht erforderlich. Herkunft oder
            Sprache der nächsten Person lassen sich nicht auswählen.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">
            So funktioniert der Videochat
          </h2>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Bestätigen Sie selbst, dass Sie mindestens 18 Jahre alt sind; dies ist keine unabhängige Altersprüfung.</li>
            <li>Erlauben Sie Ihrem Browser den Zugriff auf Kamera und Mikrofon.</li>
            <li>Starten Sie die Suche und warten Sie auf eine zufällige Zuordnung.</li>
            <li>Sie können das Gespräch jederzeit beenden oder zur nächsten Person wechseln.</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">
            Datenschutz bei WebRTC
          </h2>
          <p className="text-slate-700 mb-6">
            Audio und Video werden nach Möglichkeit direkt zwischen den Browsern übertragen. Bei
            Peer-to-Peer-Verbindungen kann die andere Person möglicherweise Ihre IP-Adresse sehen.
            Barfi zeichnet Videoanrufe nicht auf seinen Servern auf. Weitere Einzelheiten finden Sie
            in unserer{' '}
            <Link href="/privacy" className="text-pink-600 hover:underline">
              Datenschutzerklärung
            </Link>
            .
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">
            Grenzen setzen und ein Gespräch beenden
          </h2>
          <p className="text-slate-700 mb-6">
            Teilen Sie keine persönlichen oder finanziellen Daten und zeigen Sie keine Unterlagen
            oder Ortsangaben, die Sie nicht preisgeben möchten. Beenden Sie ein Gespräch, wenn Sie
            sich unwohl fühlen.             Die Schaltfläche „Block &amp; Skip“ beendet den aktuellen Chat und blockiert die andere
            Person nur während dieser Verbindung; sie sendet keinen Bericht zur Prüfung. Hinweise können Sie an
            safety@barfi.online senden.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">
            Häufige Fragen
          </h2>
          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">
            Ist Barfi kostenlos?
          </h3>
          <p className="text-slate-700 mb-4">
            Die Nutzung von Barfi ist kostenlos. Für mobile Daten können die Gebühren Ihres
            Mobilfunkanbieters anfallen.
          </p>
          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">
            Muss ich ein Konto erstellen?
          </h3>
          <p className="text-slate-700 mb-4">
            Nein. Sie benötigen ein Gerät mit Kamera und Mikrofon sowie einen aktuellen Browser mit
            WebRTC-Unterstützung.
          </p>
          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">
            Kann ich nur mit Menschen aus Deutschland sprechen?
          </h3>
          <p className="text-slate-700 mb-4">
            Nein. Die Zuordnung erfolgt zufällig und bietet keinen Länder- oder Sprachfilter.
          </p>

          <div className="mt-12 p-6 bg-pink-50 rounded-xl">
            <h2 className="text-xl font-semibold text-pink-900 mb-3">Videochat starten</h2>
            <p className="text-pink-800 mb-4">
              Barfi läuft im Browser und ist für Erwachsene ab 18 Jahren bestimmt. Das Alter wird selbst bestätigt.
            </p>
            <Link
              href="/chat"
              className="inline-block px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors font-medium"
            >
              Zum Videochat
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
