'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { hasAgeConfirmation } from './AgeGate';

const POPUNDER_SCRIPT_URL = 'https://ahuramazda.org/1/017aa19b336845594317273b666ffafd';
const LAST_POPUNDER_KEY = 'barfi_popunder_last_loaded_at';
const POPUNDER_INTERVAL_MS = 60 * 60 * 1000;

export default function AdsterraPopunder() {
  const pathname = usePathname();

  useEffect(() => {
    const loadPopunder = () => {
      try {
        if (!hasAgeConfirmation()) return;

        const lastLoadedAt = Number(localStorage.getItem(LAST_POPUNDER_KEY));
        if (Number.isFinite(lastLoadedAt) && Date.now() - lastLoadedAt < POPUNDER_INTERVAL_MS) {
          return;
        }

        localStorage.setItem(LAST_POPUNDER_KEY, String(Date.now()));
      } catch (error) {
        console.error('Unable to apply the popunder frequency limit.', error);
        return;
      }

      const script = document.createElement('script');
      script.setAttribute('data-cfasync', 'false');
      script.src = POPUNDER_SCRIPT_URL;
      script.async = true;
      document.head.appendChild(script);
    };

    loadPopunder();
    window.addEventListener('barfi-age-confirmed', loadPopunder);
    return () => window.removeEventListener('barfi-age-confirmed', loadPopunder);
  }, [pathname]);

  return null;
}
