import { View } from 'react-native';

import { embedUrl } from '@/lib/youtube';

/** Web build: a plain YouTube iframe. */
export function YouTubePlayer({ id }: { id: string }) {
  return (
    <View style={{ width: '100%', aspectRatio: 16 / 9, borderRadius: 16, overflow: 'hidden', backgroundColor: '#000' }}>
      <iframe
        src={embedUrl(id)}
        title="Sermon video"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        style={{ border: 0, width: '100%', height: '100%' }}
      />
    </View>
  );
}
