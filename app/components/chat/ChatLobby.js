'use client';

import Link from 'next/link';
import { IconCamera } from './ChatIcons';
import InviteShare from './InviteShare';

function formatOnlineCount(count) {
  if (typeof count !== 'number' || count < 1) return null;
  return count.toLocaleString();
}

export default function ChatLobby({ isConnected, onlineCount, waitingCount = 0, onStart }) {
  const formattedCount = formatOnlineCount(onlineCount);
  const statusLabel = !isConnected
    ? 'Connecting…'
    : formattedCount
      ? `${formattedCount} online`
      : 'Connected';

  return (
    <section className="chat-lobby">
      <div className="chat-lobby-scene" aria-hidden="true">
        <div className="chat-lobby-aurora chat-lobby-aurora-a" />
        <div className="chat-lobby-aurora chat-lobby-aurora-b" />
        <div className="chat-lobby-noise" />
      </div>

      <div className="chat-lobby-center">
        <div className="chat-lobby-status" aria-live="polite">
          <span className={`chat-lobby-status-dot ${isConnected ? 'is-live' : ''}`} />
          {statusLabel}
        </div>

        <h1 className="chat-lobby-title">
          Barfi
          <span className="chat-lobby-title-glow"> Random Video Chat</span>
        </h1>

        <p className="chat-lobby-sub chat-lobby-sub-desktop">
          Join a random queue to meet new people. No account needed; matching time varies.
          One-to-one random video calls. Intended for adults 18+.
        </p>
        <p className="chat-lobby-sub chat-lobby-sub-mobile">
          Random video chat. No signup required. Intended for adults 18+.
        </p>

        <p className="chat-lobby-privacy">
          Direct peer-to-peer calls send video between browsers rather than through Barfi&apos;s
          servers, but may expose your public IP address to the person you match with. Avoid
          sharing personal information.{' '}
          <Link href="/privacy" className="underline underline-offset-2">
            Privacy details
          </Link>
        </p>

        {waitingCount > 0 && (
          <p className="chat-lobby-queue">
            {waitingCount === 1 ? '1 person is waiting' : `${waitingCount} people are waiting`} — start now to try to match.
          </p>
        )}

        <div className="chat-lobby-cta-wrap">
          <div className="chat-lobby-cta-ring" aria-hidden="true" />
          <button type="button" onClick={onStart} disabled={!isConnected} className="chat-lobby-cta">
            <IconCamera className="w-6 h-6" />
            <span>{waitingCount > 0 ? 'Match now' : 'Start Matching'}</span>
          </button>
        </div>

        <InviteShare />

        <p className="chat-lobby-fine">18+ only · No signup · Skip anytime</p>

        <div className="chat-lobby-pills">
          <span>Free to use</span>
          <span>No Signup</span>
          <span>1-on-1 Video</span>
          <span>Random matches</span>
        </div>
      </div>
    </section>
  );
}
