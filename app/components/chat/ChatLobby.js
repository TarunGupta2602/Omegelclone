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
      : 'People online now';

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
          Start a random one-to-one video call when another participant is available. No account is
          required. Chat is intended for adults 18 and older.
        </p>
        <p className="chat-lobby-sub chat-lobby-sub-mobile">
          Random video chat intended for adults 18+. No account required.
        </p>

        {waitingCount > 0 && (
          <p className="chat-lobby-queue">
            {waitingCount === 1 ? '1 person is waiting' : `${waitingCount} people are waiting`} — availability can change before you are matched.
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

        <p className="chat-lobby-fine">18+ self-confirmation · No signup · Skip anytime</p>

        <div className="chat-lobby-pills">
          <span>100% Free</span>
          <span>No Signup</span>
          <span>1-on-1 Video</span>
          <span>Browser chat</span>
        </div>
      </div>
    </section>
  );
}
