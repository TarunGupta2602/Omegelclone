import { SITE_NAME, SITE_URL } from '../../lib/constants';
import Link from 'next/link';
import RelatedLinks from '../components/RelatedLinks';
import LandingPageDetails from '../components/LandingPageDetails';

const pageTitle = `Free Video Call Online, No Signup | ${SITE_NAME}`;
const pageDescription =
  'Make a free random video call in your browser without an account. Learn about mobile data, WebRTC connection limits, permissions, and privacy. For users 18+.';

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: `${SITE_URL}/free-video-call`,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${SITE_URL}/free-video-call`,
    siteName: SITE_NAME,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function FreeVideoCallPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-6">Free Video Call Online</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-8">
            Make free random video calls with no account registration. Matching may take time and
            calls may fail on networks that cannot establish a direct WebRTC connection.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Free Video Calls</h2>
          <p className="text-slate-700 mb-6">
            Barfi is free to use and does not require a subscription or paid tier. Sponsored links
            may be present, and mobile data charges from your carrier may apply.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">No Signup Required</h2>
          <p className="text-slate-700 mb-6">
            Barfi does not require an account, email, password, or profile. Confirm that you are
            at least 18 (self-declaration only), grant camera and microphone permission, and join
            the random queue.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How to Make Free Video Calls</h2>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
            <li>Visit barfi.online</li>
            <li>Confirm you&apos;re 18+ years old</li>
            <li>Allow camera and microphone access</li>
            <li>Click &quot;Start Matching&quot;</li>
            <li>Wait for an available participant and start a call if the connection succeeds</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Features of Free Video Calls on Barfi</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>Random matching</strong> - Use Next to leave a match and search again</li>
            <li><strong>Call duration</strong> - Calls can continue while both participants stay connected</li>
            <li><strong>Video quality</strong> - Depends on the devices and network connections</li>
            <li><strong>Audio controls</strong> - Mute and unmute; sound quality depends on the connection</li>
            <li><strong>Text Chat</strong> - Send text messages during video calls</li>
            <li><strong>Skip Feature</strong> - Move to next person anytime</li>
            <li><strong>Mobile browser support</strong> - Compatibility varies by device and network</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Why Choose Barfi for Free Video Calls?</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li><strong>Free to use</strong> - No subscription or paid tier is required</li>
            <li><strong>No Account</strong> - Start calling without registration</li>
            <li><strong>Availability varies</strong> - A match requires another participant to be online</li>
            <li><strong>WebRTC</strong> - Direct calls may expose your IP to the other participant</li>
            <li><strong>Safety controls</strong> - Email reports and temporary Block &amp; Skip</li>
            <li><strong>Random matches</strong> - There is no country filter or location guarantee</li>
            <li><strong>Gender preference</strong> - Mutual matching uses self-reported choices, not verified identities</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Tips for Better Video Calls</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
            <li>Use good lighting for clear video</li>
            <li>Find a quiet environment for better audio</li>
            <li>Use a stable internet connection</li>
            <li>Position your camera at eye level</li>
            <li>Be respectful and kind to your call partner</li>
            <li>Have conversation topics ready</li>
          </ul>

          <div className="mt-12 p-6 bg-pink-50 rounded-xl">
            <h3 className="text-xl font-semibold text-pink-900 mb-3">Start Making Free Video Calls Now</h3>
            <p className="text-pink-800 mb-4">
              No account is required. Matching may take time and depends on other participants being available.
            </p>
            <Link 
              href="/chat"
              className="inline-block px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors font-medium"
            >
              Start Free Video Call
            </Link>
          </div>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Frequently Asked Questions</h2>
          
          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Is it really free?</h3>
          <p className="text-slate-700 mb-4">
            Barfi is free to use with no subscription or paid tier. Sponsored links and your
            mobile carrier&apos;s data charges may apply.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Do I need to create an account?</h3>
          <p className="text-slate-700 mb-4">
            No account is needed. Users self-confirm that they are 18+; age is not independently
            verified. Matching depends on available participants.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Are there time limits on calls?</h3>
          <p className="text-slate-700 mb-4">
            Barfi does not display a fixed call timer, but calls can end if either participant
            leaves, the network fails, or the service disconnects.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Can I use it on my phone?</h3>
          <p className="text-slate-700 mb-4">
            Yes, Barfi works on mobile browsers, so you can make free video calls from your phone 
            or tablet without downloading an app.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-6 mb-2">Is it safe?</h3>
          <p className="text-slate-700 mb-4">
            Barfi asks users to self-confirm they are 18+, but does not independently verify age
            or provide an in-chat moderation queue. Reports open an email draft; Block &amp; Skip
            ends the current match. Review the safety guidelines before using the service.
          </p>

          <LandingPageDetails page="call" />
          <RelatedLinks
            links={[
              { href: '/random-video-chat', label: 'Random video chat' },
              { href: '/free-video-chat-with-strangers', label: 'Free video chat with strangers' },
              { href: '/safety', label: 'Safety guidelines' },
              { href: '/privacy', label: 'Privacy policy' },
            ]}
          />
        </div>
      </div>
    </main>
  );
}
