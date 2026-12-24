export const SITE_NAME = 'Barfi';
export const SITE_URL = 'https://barfi.online';
export const SITE_TAGLINE = 'Random Video Chat — Meet New People';
export const SITE_DESCRIPTION =
  'Barfi is a free random video chat platform for adults 18+. No account is required; age is self-declared. Matching and calls depend on other users and network compatibility.';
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
