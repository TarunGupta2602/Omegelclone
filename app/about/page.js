import { SITE_NAME, SITE_URL } from '../../lib/constants';

export const metadata = {
  title: `About ${SITE_NAME}`,
  description: `Learn about ${SITE_NAME} - a free random video chat platform for adults 18+. No signup required.`,
};

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-pink-600 mb-8">About Barfi</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-slate-700 mb-6">
            Barfi is a free random video chat platform that connects you with strangers from around the world. 
            Our platform enables instant 1-on-1 video conversations without requiring any signup or registration.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">What We Offer</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-700">
            <li>Free random video matching with strangers</li>
            <li>No signup or account required</li>
            <li>Instant 1-on-1 webcam connections</li>
            <li>Works on desktop and mobile browsers</li>
            <li>Peer-to-peer WebRTC technology for privacy</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">How It Works</h2>
          <ol className="list-decimal pl-6 space-y-2 text-slate-700">
            <li>Confirm you are 18+ years old</li>
            <li>Allow camera and microphone access</li>
            <li>Click "Start Matching" to join the queue</li>
            <li>Get paired with another random user</li>
            <li>Chat, skip, or report as needed</li>
          </ol>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Our Mission</h2>
          <p className="text-slate-700 mb-6">
            We believe in creating a simple, accessible platform for adults to connect through video chat. 
            Our goal is to provide a safe environment where users can have spontaneous conversations 
            with new people from anywhere in the world.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Age Requirement</h2>
          <p className="text-slate-700 mb-6">
            Barfi is strictly for adults 18 years and older. We enforce age verification to ensure 
            a safe environment for all users. Minors are strictly prohibited from using this platform.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Privacy & Security</h2>
          <p className="text-slate-700 mb-6">
            We use WebRTC peer-to-peer technology, which means your video streams connect directly 
            to other users when possible. We do not record or archive video conversations. 
            For more details, please review our Privacy Policy.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">Contact Us</h2>
          <p className="text-slate-700">
            Have questions or concerns? Reach out to us at{' '}
            <a href="mailto:support@barfi.online" className="text-pink-600 hover:underline">
              support@barfi.online
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
