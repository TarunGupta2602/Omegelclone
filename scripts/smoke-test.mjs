/**
 * Lightweight smoke checks for Barfi.
 * Run: npm test
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const { SITE_URL, SITE_NAME, getIceServers } = await import(
  pathToFileURL(join(root, 'lib/constants.js')).href
);

let failed = 0;
function check(name, fn) {
  try {
    fn();
    console.log(`✓ ${name}`);
  } catch (err) {
    failed += 1;
    console.error(`✗ ${name}`);
    console.error(`  ${err.message}`);
  }
}

check('SITE_URL is production domain', () => {
  assert.equal(SITE_URL, 'https://barfi.online');
  assert.equal(SITE_NAME, 'Barfi');
});

check('ICE servers are STUN-only (no TURN)', () => {
  const { iceServers } = getIceServers();
  assert.ok(iceServers.length >= 1);
  assert.ok(iceServers.every((s) => String(s.urls).includes('stun:')));
  assert.ok(iceServers.every((s) => !String(s.urls).includes('turn:')));
});

check('server validates room membership for messages', () => {
  const src = readFileSync(join(root, 'server.js'), 'utf8');
  assert.match(src, /peersShareRoom/);
  assert.match(src, /send-message/);
});

check('Chat CSS is split from globals', () => {
  const globals = readFileSync(join(root, 'app/globals.css'), 'utf8');
  const chat = readFileSync(join(root, 'app/chat.css'), 'utf8');
  assert.doesNotMatch(globals, /\.chat-shell\s*\{/);
  assert.match(chat, /\.chat-shell\s*\{/);
});

check('Lobby has invite share loop', () => {
  const lobby = readFileSync(join(root, 'app/components/chat/ChatLobby.js'), 'utf8');
  const invite = readFileSync(join(root, 'app/components/chat/InviteShare.js'), 'utf8');
  const inviteLib = readFileSync(join(root, 'lib/invite.js'), 'utf8');
  assert.match(lobby, /InviteShare/);
  assert.match(invite, /WhatsApp/);
  assert.match(inviteLib, /from=invite/);
});

if (failed > 0) {
  console.error(`\n${failed} smoke check(s) failed`);
  process.exit(1);
}
console.log(`\nAll smoke checks passed`);
