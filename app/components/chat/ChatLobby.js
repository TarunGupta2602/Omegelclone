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

        <div className="mb-6 w-full max-w-md">
          <div className="mb-6">
            <legend className="mb-3 text-sm font-bold text-white/90 tracking-wide">Select your gender</legend>
            <div className="grid grid-cols-2 gap-3">
              {['male', 'female'].map((value) => (
                <label key={value} className={`relative flex cursor-pointer items-center justify-center gap-3 rounded-xl border-2 px-4 py-3.5 text-sm font-semibold text-white transition-all duration-300 ${
                  gender === value 
                    ? 'border-pink-500 bg-gradient-to-br from-pink-500/20 to-pink-600/10 shadow-[0_0_25px_rgba(236,72,153,0.4)] scale-[1.02]' 
                    : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10 hover:scale-[1.01]'
                }`}>
                  <input
                    type="radio"
                    name="matching-gender"
                    value={value}
                    checked={gender === value}
                    onChange={() => onGenderChange(value)}
                    className="sr-only"
                  />
                  <span className="text-lg">{value === 'male' ? '👨' : '👩'}</span>
                  <span>{value === 'male' ? 'Male' : 'Female'}</span>
                  {gender === value && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-pink-500 text-xs">✓</span>
                  )}
                </label>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <legend className="mb-3 text-sm font-bold text-white/90 tracking-wide">Who would you like to meet?</legend>
            <div className="grid grid-cols-3 gap-2.5">
              {['male', 'female', 'both'].map((value) => (
                <label key={value} className={`relative flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 px-3 py-3 text-sm font-semibold text-white transition-all duration-300 ${
                  preference === value 
                    ? 'border-pink-500 bg-gradient-to-br from-pink-500/20 to-pink-600/10 shadow-[0_0_25px_rgba(236,72,153,0.4)] scale-[1.02]' 
                    : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10 hover:scale-[1.01]'
                }`}>
                  <input
                    type="radio"
                    name="matching-preference"
                    value={value}
                    checked={preference === value}
                    onChange={() => onPreferenceChange(value)}
                    className="sr-only"
                  />
                  <span className="text-base">{value === 'male' ? '👨' : value === 'female' ? '👩' : '👫'}</span>
                  <span>{value === 'both' ? 'Both' : value === 'male' ? 'Male' : 'Female'}</span>
                  {preference === value && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-pink-500 text-xs">✓</span>
                  )}
                </label>
              ))}
            </div>
          </div>
          <p className="mt-4 rounded-lg bg-white/5 px-4 py-3 text-xs leading-relaxed text-white/60 border border-white/5">
            <span className="font-semibold text-white/80">ℹ️</span> Gender is self-reported, not verified. Your selections are saved in this browser. After 40 seconds without a compatible match, your preference temporarily broadens to Both.
          </p>
          {selectionError && (
            <p role="alert" className="mt-3 rounded-lg bg-rose-500/20 px-4 py-2.5 text-sm font-medium text-rose-300 border border-rose-500/30">{selectionError}</p>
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
