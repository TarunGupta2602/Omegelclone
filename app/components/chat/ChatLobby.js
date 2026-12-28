'use client';

import Link from 'next/link';
import { IconCamera } from './ChatIcons';
import InviteShare from './InviteShare';

function formatOnlineCount(count) {
  if (typeof count !== 'number' || count < 1) return null;
  return count.toLocaleString();
}

export default function ChatLobby({
  isConnected,
  onlineCount,
  waitingCount = 0,
  gender,
  preference,
  selectionError,
  onGenderChange,
  onPreferenceChange,
  onStart,
}) {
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

        <div className="chat-lobby-matches">
          <span className="chat-lobby-matches-count">12,450+</span>
          <span className="chat-lobby-matches-label">matches today</span>
        </div>

        <h1 className="chat-lobby-title">
          Barfi
          <span className="chat-lobby-title-glow"> Free Random Video Chat</span>
        </h1>

        <p className="chat-lobby-tagline">Connect Instantly. Chat Freely.</p>

        <p className="chat-lobby-sub chat-lobby-sub-desktop">
          Free browser-based video chat with no signup, login, or subscription. Choose a
          self-reported gender preference and join a random one-to-one call. For users 18+;
          availability and connection quality vary.
        </p>
        <p className="chat-lobby-sub chat-lobby-sub-mobile">
          Free random video chat. No account or subscription. For users 18+.
        </p>

        {waitingCount > 0 && (
          <p className="chat-lobby-queue">
            {waitingCount === 1 ? '1 person is waiting' : `${waitingCount} people are waiting`} — both preferences must be compatible.
          </p>
        )}

        <div className="mb-5 w-full max-w-md text-left">
          <fieldset className="mb-4">
            <legend className="mb-2 text-sm font-bold text-white">Select your gender</legend>
            <div className="grid grid-cols-2 gap-2">
              {['male', 'female'].map((value) => (
                <label key={value} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm text-white transition-all duration-200 ${
                  gender === value 
                    ? 'border-pink-500/50 bg-pink-500/20 shadow-[0_0_15px_rgba(236,72,153,0.3)]' 
                    : 'border-white/15 bg-white/5 hover:border-white/25 hover:bg-white/10'
                }`}>
                  <input
                    type="radio"
                    name="matching-gender"
                    value={value}
                    checked={gender === value}
                    onChange={() => onGenderChange(value)}
                    className="accent-pink-500"
                  />
                  <span>{value === 'male' ? 'Male' : 'Female'}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-sm font-bold text-white">Who would you like to meet?</legend>
            <div className="grid grid-cols-3 gap-2">
              {['male', 'female', 'both'].map((value) => (
                <label key={value} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm text-white transition-all duration-200 ${
                  preference === value 
                    ? 'border-pink-500/50 bg-pink-500/20 shadow-[0_0_15px_rgba(236,72,153,0.3)]' 
                    : 'border-white/15 bg-white/5 hover:border-white/25 hover:bg-white/10'
                }`}>
                  <input
                    type="radio"
                    name="matching-preference"
                    value={value}
                    checked={preference === value}
                    onChange={() => onPreferenceChange(value)}
                    className="accent-pink-500"
                  />
                  <span>{value === 'both' ? 'Both' : value === 'male' ? 'Male' : 'Female'}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <p className="mt-3 text-xs leading-relaxed text-white/60">
            Gender is self-reported, not verified. Your selections are saved in this browser. After 40 seconds without a compatible match, your preference temporarily broadens to Both.
          </p>
          {selectionError && (
            <p role="alert" className="mt-2 text-sm font-medium text-rose-300">{selectionError}</p>
          )}
        </div>

        <div className="chat-lobby-cta-wrap">
          <div className="chat-lobby-cta-ring" aria-hidden="true" />
          <button type="button" onClick={onStart} disabled={!isConnected || !gender} className="chat-lobby-cta">
            <IconCamera className="w-6 h-6" />
            <span>Start Matching</span>
          </button>
        </div>

        <InviteShare />

        <p className="chat-lobby-fine">18+ only · No signup · No subscription · Skip anytime</p>

        <div className="chat-lobby-pills">
          <span>Free to use</span>
          <span>No Signup</span>
          <span>No subscription</span>
          <span>1-on-1 Video</span>
          <span>Random matches</span>
        </div>
      </div>
    </section>
  );
}
