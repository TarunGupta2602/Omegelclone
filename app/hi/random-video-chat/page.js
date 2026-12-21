import Link from 'next/link';
import { SITE_NAME, SITE_URL } from '../../../lib/constants';

export const metadata = {
  title: 'रैंडम वीडियो चैट - मुफ्त वीडियो चैट स्ट्रेंजर्स के साथ | Barfi',
  description: 'Barfi पर मुफ्त रैंडम वीडियो चैट। उपलब्ध प्रतिभागी से 1-on-1 वीडियो कॉल की कोशिश करें। अकाउंट की ज़रूरत नहीं। यह सेवा 18+ के लिए है; उम्र की पुष्टि स्वयं करनी होती है।',
  alternates: {
    canonical: `${SITE_URL}/hi/random-video-chat`,
    languages: {
      en: `${SITE_URL}/random-video-chat`,
      'hi': `${SITE_URL}/hi/random-video-chat`,
      de: `${SITE_URL}/de/random-video-chat`,
      'x-default': `${SITE_URL}/random-video-chat`,
    },
  },
  openGraph: {
    title: 'रैंडम वीडियो चैट - मुफ्त वीडियो चैट स्ट्रेंजर्स के साथ | Barfi',
    description: 'Barfi पर मुफ्त रैंडम वीडियो चैट। उपलब्ध प्रतिभागी से 1-on-1 वीडियो कॉल की कोशिश करें। अकाउंट की ज़रूरत नहीं। यह सेवा 18+ के लिए है; उम्र की पुष्टि स्वयं करनी होती है।',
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
    description: 'Barfi पर मुफ्त रैंडम वीडियो चैट। उपलब्ध प्रतिभागी से 1-on-1 वीडियो कॉल की कोशिश करें। अकाउंट की ज़रूरत नहीं। यह सेवा 18+ के लिए है; उम्र की पुष्टि स्वयं करनी होती है।',
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function HindiRandomVideoChatPage() {
  return (
      <main lang="hi" className="flex-1 bg-white min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl font-bold text-pink-600 mb-8">रैंडम वीडियो चैट - नए लोगों से मिलें</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-slate-700 mb-8">
              Barfi पर 18 वर्ष या उससे अधिक उम्र के वयस्क ब्राउज़र में रैंडम 1-on-1 वीडियो चैट कर सकते हैं। उम्र की पुष्टि उपयोगकर्ता स्वयं करते हैं; यह स्वतंत्र उम्र सत्यापन नहीं है। कोई अकाउंट बनाने की ज़रूरत नहीं है। मिलान उपलब्धता के अनुसार रैंडम होता है।
            </p>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Barfi क्यों चुनें?</h2>
            <p className="text-slate-700 mb-6">
              Barfi ब्राउज़र में रैंडम वीडियो बातचीत शुरू करने का एक सरल तरीका है:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
              <li><strong>बिल्कुल मुफ्त</strong> — कोई सब्सक्रिप्शन फीस नहीं, कोई छिपी लागत नहीं</li>
              <li><strong>कोई साइनअप नहीं</strong> — अकाउंट बनाने की ज़रूरत नहीं, बस क्लिक करें और चैट करें</li>
              <li><strong>रैंडम मिलान</strong> — उपलब्ध होने पर किसी दूसरे प्रतिभागी से जुड़ें</li>
              <li><strong>ब्राउज़र में चलता है</strong> — WebRTC समर्थित आधुनिक ब्राउज़र का उपयोग करें</li>
              <li><strong>मोबाइल पर उपलब्ध</strong> — फोन या कंप्यूटर से ब्राउज़र खोलें</li>
            </ul>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">कैसे शुरू करें?</h2>
            <p className="text-slate-700 mb-6">
              शुरू करना बहुत आसान है, बस इन स्टेप्स फॉलो करें:
            </p>
            <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
              <li>Barfi को अपने ब्राउज़र में खोलें (Chrome, Safari, Firefox, Edge)</li>
              <li>खुद पुष्टि करें कि आपकी उम्र 18 साल या उससे अधिक है</li>
              <li>कैमरा और माइक्रोफोन की परमिशन दें</li>
              <li>&quot;Start Chatting&quot; बटन पर क्लिक करें</li>
              <li>किसी उपलब्ध प्रतिभागी से रैंडम मिलान की प्रतीक्षा करें</li>
            </ol>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">सुरक्षा टिप्स</h2>
            <p className="text-slate-700 mb-6">
              वीडियो चैट करते समय अपनी सुरक्षा का ध्यान रखें:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
              <li>कभी भी व्यक्तिगत जानकारी शेयर न करें (नाम, पता, फोन नंबर)</li>
              <li>न्यूट्रल बैकग्राउंड इस्तेमाल करें</li>
              <li>अगर असहज महसूस हो तो तुरंत कन्वर्सेशन खत्म करें</li>
              <li>असहज बातचीत छोड़ें या मौजूदा व्यक्ति को ब्लॉक करके आगे बढ़ें</li>
              <li>याद रखें, आप किसी भी समय नेक्स्ट पर क्लिक कर सकते हैं</li>
            </ul>
            <p className="text-slate-700 mb-6">
              अधिक जानकारी के लिए हमारा <Link href="/safety" className="text-pink-600 hover:underline">Safety Guidelines</Link> पेज देखें।
            </p>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">प्राइवेसी</h2>
            <p className="text-slate-700 mb-6">
              Barfi WebRTC का उपयोग करता है और उपलब्ध होने पर वीडियो सीधे दूसरे व्यक्ति के ब्राउज़र से जुड़ता है। Peer-to-peer कॉल में दूसरा व्यक्ति आपका IP पता देख सकता है। Barfi अपने सर्वर पर वीडियो कॉल रिकॉर्ड नहीं करता। अधिक जानकारी के लिए हमारी <Link href="/privacy" className="text-pink-600 hover:underline">Privacy Policy</Link> पढ़ें।
            </p>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">मोबाइल पर बेहतर वीडियो चैट कैसे करें?</h2>
            <p className="text-slate-700 mb-6">
              भारत में बहुत से लोग मोबाइल डेटा से वीडियो कॉल करते हैं। कॉल शुरू करने से पहले देखें कि आपके फोन का कैमरा और माइक्रोफोन किसी दूसरी ऐप में इस्तेमाल तो नहीं हो रहे। यदि वीडियो रुक-रुक कर चले, तो खुले हुए डाउनलोड या स्ट्रीमिंग ऐप बंद करें और बेहतर सिग्नल वाली जगह पर जाएँ। Wi-Fi या मोबाइल डेटा में से जो कनेक्शन स्थिर हो, उसे चुनें। कमजोर नेटवर्क पर वीडियो की गुणवत्ता बदल सकती है; यह जरूरी नहीं कि सामने वाले व्यक्ति के कैमरे में समस्या हो।
            </p>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">पहली बातचीत को सहज रखें</h2>
            <p className="text-slate-700 mb-6">
              नई मुलाकात में हल्के विषयों से शुरुआत करें—जैसे पसंदीदा संगीत, फिल्में, खाना या यात्रा। सामने वाले को जवाब देने का समय दें और निजी सवालों का दबाव न बनाएँ। किसी विषय पर बात नहीं करनी हो तो साफ़ कहें और बातचीत को दूसरे विषय पर ले जाएँ। कैमरे पर वही चीज़ें दिखाएँ जिन्हें आप किसी अनजान व्यक्ति के साथ साझा करने में सहज हों। दोनों लोगों की सहमति और सहजता बातचीत को बेहतर बनाती है।
            </p>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">कैमरा और माइक्रोफोन की अनुमति</h2>
            <p className="text-slate-700 mb-6">
              ब्राउज़र कैमरा और माइक्रोफोन की अनुमति माँगेगा; अनुमति देने से पहले सुनिश्चित करें कि आप Barfi की सही वेबसाइट पर हैं। आप अपने ब्राउज़र की साइट सेटिंग्स में जाकर इन अनुमतियों को कभी भी बदल सकते हैं। यदि कैमरा नहीं खुलता, तो जाँचें कि कोई दूसरी ऐप उसका उपयोग तो नहीं कर रही और ब्राउज़र में Barfi के लिए अनुमति चालू है। पेज दोबारा खोलने से पहले अपनी सेटिंग्स सहेज लें।
            </p>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">कॉल के दौरान अपनी सीमाएँ तय करें</h2>
            <p className="text-slate-700 mb-6">
              वीडियो चैट में बातचीत जारी रखना आपकी पसंद है। यदि कोई व्यक्ति निजी जानकारी माँगे, अनुचित व्यवहार करे या आपको असहज महसूस कराए, तो जवाब देना जरूरी नहीं—कॉल समाप्त करें या अगले व्यक्ति पर जाएँ। Block &amp; Skip मौजूदा व्यक्ति को केवल मौजूदा कनेक्शन के दौरान ब्लॉक करता है; यह समीक्षा के लिए रिपोर्ट नहीं भेजता। किसी चिंता के लिए safety@barfi.online पर ईमेल करें। अपना पूरा नाम, फोन नंबर, घर का पता, भुगतान जानकारी या सोशल मीडिया अकाउंट साझा न करें। कमरे में रखे दस्तावेज़, स्कूल या कार्यस्थल का पहचान-पत्र और स्क्रीन पर दिखती सूचनाएँ भी कैमरे में आ सकती हैं, इसलिए आसपास पर ध्यान दें।
            </p>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">भारत से जुड़ने के बारे में</h2>
            <p className="text-slate-700 mb-6">
              Barfi पर मिलान रैंडम होता है; इससे यह गारंटी नहीं मिलती कि अगला व्यक्ति भारत से ही होगा या आपकी पसंद की भाषा बोलेगा। हिंदी, अंग्रेज़ी या किसी अन्य भाषा में बात शुरू कर सकते हैं और सामने वाले की सुविधा पूछ सकते हैं। शहर या राज्य बताना आपकी मर्ज़ी है—अगर अपनी लोकेशन निजी रखना चाहते हैं, तो सामान्य जवाब देना पर्याप्त है। मिलने वाले लोगों की उपलब्धता समय और नेटवर्क गतिविधि के अनुसार बदल सकती है।
            </p>

            <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">कनेक्शन या वीडियो में परेशानी हो तो</h2>
            <p className="text-slate-700 mb-6">
              यदि आपको सामने वाला दिखाई नहीं देता, तो पहले कैमरा अनुमति और इंटरनेट कनेक्शन जाँचें। ब्राउज़र का नया संस्करण इस्तेमाल करें और सुनिश्चित करें कि फोन का बैटरी-सेवर कैमरा या नेटवर्क सीमित नहीं कर रहा। आवाज़ न आए तो माइक्रोफोन अनुमति और डिवाइस का म्यूट बटन देखें। हर समस्या का हल बार-बार पेज रीफ्रेश करना नहीं होता—कनेक्शन स्थिर होने तक प्रतीक्षा करें, फिर दोबारा प्रयास करें। मोबाइल डेटा उपयोग करने पर आपके ऑपरेटर के डेटा शुल्क लागू हो सकते हैं, भले ही Barfi का उपयोग मुफ्त हो।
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
                Barfi वेब ब्राउज़र में चलता है, इसलिए यह Jio, Airtel, Vi और BSNL जैसे नेटवर्क पर इस्तेमाल किया जा सकता है। वीडियो की गुणवत्ता नेटवर्क की स्थिरता और उपलब्ध बैंडविड्थ पर निर्भर करती है।
              </p>
            </details>

            <details className="bg-slate-50 p-4 rounded-lg mb-4">
              <summary className="font-semibold text-slate-900 cursor-pointer">क्या मैं सिर्फ हिंदी बोलने वाले लोगों से जुड़ सकता हूँ?</summary>
              <p className="mt-2 text-slate-600">
                नहीं, मिलान रैंडम होता है और भाषा या देश चुनने का फ़िल्टर उपलब्ध नहीं है। आप बातचीत की शुरुआत में अपनी पसंदीदा भाषा बता सकते हैं।
              </p>
            </details>

            <details className="bg-slate-50 p-4 rounded-lg mb-4">
              <summary className="font-semibold text-slate-900 cursor-pointer">क्या वीडियो चैट के लिए ऐप डाउनलोड करना होगा?</summary>
              <p className="mt-2 text-slate-600">
                नहीं, Barfi को आधुनिक वेब ब्राउज़र में खोलें। कैमरा और माइक्रोफोन की अनुमति देने के लिए आपको ब्राउज़र का उपयोग करना होगा।
              </p>
            </details>

            <div className="bg-gradient-to-br from-pink-50 to-rose-100 p-8 rounded-lg text-center mt-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">अभी शुरू करें</h2>
              <p className="text-slate-700 mb-6">
                उपलब्धता के अनुसार किसी दूसरे प्रतिभागी से रैंडम मिलान का प्रयास करें।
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
  );
}
