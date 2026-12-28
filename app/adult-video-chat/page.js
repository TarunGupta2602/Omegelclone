import { permanentRedirect } from 'next/navigation';

export default function LegacyRandomVideoChatRedirect() {
  permanentRedirect('/random-video-chat');
}
