export const SITE_NAME = 'Barfi';
export const SITE_URL = 'https://barfi.online';
export const SITE_TAGLINE = 'Random Video Chat — Meet New People';
export const SITE_DESCRIPTION =
  'Barfi is a free random video chat platform. Connect with strangers instantly through 1-on-1 webcam calls. No signup required. Adults 18+ only.';
export const SUPPORT_EMAIL = 'support@barfi.online';
export const SAFETY_EMAIL = 'safety@barfi.online';
export const PRIVACY_EMAIL = 'privacy@barfi.online';


/**
 * ICE servers for WebRTC — public STUN only (no TURN relay).
 * Direct peer-to-peer works for most home Wi-Fi and mobile networks.
 */
export function getIceServers() {
  return {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun.cloudflare.com:3478' },
    ],
  };
}
