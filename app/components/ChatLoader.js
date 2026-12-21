'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import AgeGate, { hasAgeConfirmation } from './AgeGate';
import ChatSkeleton from './ChatSkeleton';

const ChatPage = dynamic(() => import('./ChatPage'), {
  ssr: false,
  loading: () => <ChatSkeleton />,
});

export default function ChatLoader() {
  const [ageConfirmed, setAgeConfirmed] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setAgeConfirmed(hasAgeConfirmation());
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (!ageConfirmed) {
    return <AgeGate onConfirm={() => setAgeConfirmed(true)} />;
  }

  return <ChatPage />;
}
