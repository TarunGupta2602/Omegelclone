import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '../../../lib/constants';

export const metadata = {
  title: 'रैंडम वीडियो चैट - मुफ्त वीडियो चैट स्ट्रेंजर्स के साथ | Barfi',
  description: 'Barfi पर मुफ्त रैंडम वीडियो चैट। दुनिया भर के लोगों के साथ 1-on-1 वीडियो कॉल्स करें। कोई साइनअप नहीं, तुरंत कनेक्ट। 18+ वयस्कों के लिए।',
  alternates: {
    canonical: `${SITE_URL}/hi/random-video-chat`,
  },
  openGraph: {
    title: 'रैंडम वीडियो चैट - मुफ्त वीडियो चैट स्ट्रेंजर्स के साथ | Barfi',
    description: 'Barfi पर मुफ्त रैंडम वीडियो चैट। दुनिया भर के लोगों के साथ 1-on-1 वीडियो कॉल्स करें। कोई साइनअप नहीं, तुरंत कनेक्ट। 18+ वयस्कों के लिए।',
    url: `${SITE_URL}/hi/random-video-chat`,
    siteName: SITE_NAME,
    locale: 'hi_IN',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Barfi - रैंडम वीडियो चैट',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'रैंडम वीडियो चैट - मुफ्त वीडियो चैट स्ट्रेंजर्स के साथ | Barfi',
    description: 'Barfi पर मुफ्त रैंडम वीडियो चैट। दुनिया भर के लोगों के साथ 1-on-1 वीडियो कॉल्स करें। कोई साइनअप नहीं, तुरंत कनेक्ट। 18+ वयस्कों के लिए।',
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function HindiRandomVideoChatPage() {
  return (
    <>
      <link rel="alternate" hreflang="en" href={`${SITE_URL}/`} />
      <link rel="alternate" hreflang="hi" href={`${SITE_URL}/hi/random-video-chat`} />
      <link rel="alternate" hreflang="x-default" href={`${SITE_URL}/`} />
      
      <main className="flex-1 bg-white min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl font-bold text-pink-600 mb-8">रैंडम वीडियो चैट - नए लोगों से मिलें</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-slate-700 mb-8">
              Barfi पर आप दुनिया भर के लोगों के साथ मुफ्त रैंडम वीडियो चैट कर सकते हैं। कोई साइनअप नहीं, कोई फीस नहीं, बस तुरंत शुरू करें। 
              18+ वयस्कों के लिए डिज़ाइन किया गया। चाहे आप मुंबई, दिल्ली, बैंगलोर में हों या कहीं और, आप सेकंड्स में चैटिंग शुरू कर सकते हैं।
            </p>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Barfi क्यों चुनें?</h2>
            <p className="text-slate-700 mb-6">
              Barfi का उपयोग करना आसान और सुरक्षित है। यहाँ कुछ कारण हैं:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
              <li><strong>बिल्कुल मुफ्त</strong> — कोई सब्सक्रिप्शन फीस नहीं, कोई छिपी लागत नहीं</li>
              <li><strong>कोई साइनअप नहीं</strong> — अकाउंट बनाने की ज़रूरत नहीं, बस क्लिक करें और चैट करें</li>
              <li><strong>तुरंत कनेक्शन</strong> — सेकंड्स में रैंडम स्ट्रेंजर से मिलें</li>
              <li><strong>भारत में काम करता है</strong> — Jio, Airtel, Vi सभी नेटवर्क्स पर अच्छी तरह से चलता है</li>
              <li><strong>मोबाइल-फ्रेंडली</strong> — फोन पर भी बिल्कुल वही अनुभव</li>
            </ul>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">कैसे शुरू करें?</h2>
            <p className="text-slate-700 mb-6">
              शुरू करना बहुत आसान है, बस इन स्टेप्स फॉलो करें:
            </p>
            <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
              <li>Barfi को अपने ब्राउज़र में खोलें (Chrome, Safari, Firefox, Edge)</li>
              <li>कन्फर्म करें कि आप 18+ साल के हैं</li>
              <li>कैमरा और माइक्रोफोन की परमिशन दें</li>
              <li>"Start Chatting" बटन पर क्लिक करें</li>
              <li>तुरंत रैंडम स्ट्रेंजर से कनेक्ट हो जाएंगे</li>
            </ol>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">सुरक्षा टिप्स</h2>
            <p className="text-slate-700 mb-6">
              वीडियो चैट करते समय अपनी सुरक्षा का ध्यान रखें:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
              <li>कभी भी व्यक्तिगत जानकारी शेयर न करें (नाम, पता, फोन नंबर)</li>
              <li>न्यूट्रल बैकग्राउंड इस्तेमाल करें</li>
              <li>अगर असहज महसूस हो तो तुरंत कन्वर्सेशन खत्म करें</li>
              <li>अनुचित व्यवहार करने वालों को रिपोर्ट करें</li>
              <li>याद रखें, आप किसी भी समय नेक्स्ट पर क्लिक कर सकते हैं</li>
            </ul>
            <p className="text-slate-700 mb-6">
              पूरी सुरक्षा जानकारी के लिए हमारा <Link href="/safety" className="text-pink-600 hover:underline">Safety Guidelines</Link> पेज देखें।
            </p>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">प्राइवेसी</h2>
            <p className="text-slate-700 mb-6">
              Barfi WebRTC peer-to-peer टेक्नोलॉजी का उपयोग करता है, जिसका मतलब है कि आपका वीडियो दूसरे यूज़र्स के साथ सीधे कनेक्ट होता है। 
              हम आपकी वीडियो कॉल्स रिकॉर्ड या स्टोर नहीं करते। अधिक जानकारी के लिए हमारी <Link href="/privacy" className="text-pink-600 hover:underline">Privacy Policy</Link> पढ़ें।
            </p>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">अक्सर पूछे जाने वाले सवाल</h2>
            
            <details className="bg-slate-50 p-4 rounded-lg mb-4">
              <summary className="font-semibold text-slate-900 cursor-pointer">क्या Barfi वाकई मुफ्त है?</summary>
              <p className="mt-2 text-slate-600">
                हाँ, Barfi बिल्कुल मुफ्त है। कोई सब्सक्रिप्शन फीस नहीं, कोई छिपी लागत नहीं।
              </p>
            </details>

            <details className="bg-slate-50 p-4 rounded-lg mb-4">
              <summary className="font-semibold text-slate-900 cursor-pointer">क्या मुझे अकाउंट बनाना होगा?</summary>
              <p className="mt-2 text-slate-600">
                नहीं, कोई अकाउंट की ज़रूरत नहीं है। बस 18+ कन्फर्म करें और चैटिंग शुरू करें।
              </p>
            </details>

            <details className="bg-slate-50 p-4 rounded-lg mb-4">
              <summary className="font-semibold text-slate-900 cursor-pointer">क्या यह मोबाइल पर काम करता है?</summary>
              <p className="mt-2 text-slate-600">
                हाँ, Barfi Android और iPhone दोनों पर काम करता है। Chrome या Safari ब्राउज़र का उपयोग करें।
              </p>
            </details>

            <details className="bg-slate-50 p-4 rounded-lg mb-4">
              <summary className="font-semibold text-slate-900 cursor-pointer">क्या Jio और Airtel पर चलेगा?</summary>
              <p className="mt-2 text-slate-600">
                हाँ, Barfi सभी भारतीय नेटवर्क्स (Jio, Airtel, Vi, BSNL) पर 4G और 5G पर अच्छी तरह से काम करता है।
              </p>
            </details>

            <div className="bg-gradient-to-br from-pink-50 to-rose-100 p-8 rounded-lg text-center mt-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">अभी शुरू करें</h2>
              <p className="text-slate-700 mb-6">
                दुनिया भर के लोगों से मिलें। बस एक क्लिक दूर है।
              </p>
              <Link
                href="/chat"
                className="inline-block px-8 py-4 bg-pink-600 text-white rounded-xl font-semibold hover:bg-pink-700 transition-colors text-lg"
              >
                चैटिंग शुरू करें
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
