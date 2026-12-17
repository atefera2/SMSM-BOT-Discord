import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';

import { embedUrl } from '@/lib/youtube';

/** Plays a YouTube video inside the app (iPhone and Android). */
export function YouTubePlayer({ id }: { id: string }) {
  return (
    <View style={styles.frame}>
      <WebView
        source={{ uri: embedUrl(id) }}
        allowsFullscreenVideo
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { width: '100%', aspectRatio: 16 / 9, borderRadius: 16, overflow: 'hidden', backgroundColor: '#000' },
});
