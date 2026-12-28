export const SITE_NAME = 'Barfi';
export const SITE_URL = 'https://barfi.online';
export const SITE_TAGLINE = 'Free Random Video Chat — No Signup or Subscription';
export const SITE_DESCRIPTION =
  'Free random video chat with strangers. No signup, login, or subscription. Choose a self-reported gender preference. Intended for users 18+.';
export const SUPPORT_EMAIL = 'support@barfi.online';
export const SAFETY_EMAIL = 'safety@barfi.online';
export const PRIVACY_EMAIL = 'privacy@barfi.online';


/**
 * ICE servers for WebRTC — public STUN only (no TURN relay).
 * Direct peer-to-peer may fail on restrictive networks and can expose network details to peers.
 */
export function getIceServers() {
  return {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun.cloudflare.com:3478' },
    ],
  };
}
