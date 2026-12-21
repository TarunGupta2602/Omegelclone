import { SITE_URL } from '../../lib/constants';

export const metadata = {
  alternates: {
    canonical: `${SITE_URL}/chat`,
  },
  robots: { index: false, follow: true },
};

export default function ChatLayout({ children }) {
  return children;
}
