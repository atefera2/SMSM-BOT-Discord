import { useLocalSearchParams } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { ScrollView, View } from 'react-native';

import { YouTubePlayer } from '@/components/YouTubePlayer';
import { Button, H2, Muted } from '@/components/ui';
import { space } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

export default function SermonScreen() {
  const { c } = useTheme();
  const { id, title, published } = useLocalSearchParams<{ id: string; title?: string; published?: string }>();
  const date = published
    ? new Date(published).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
    : undefined;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.bg }} contentContainerStyle={{ padding: space.page, gap: 16 }}>
      <YouTubePlayer id={id} />
      <View style={{ gap: 4 }}>
        {title ? <H2>{title}</H2> : null}
        {date ? <Muted>{date}</Muted> : null}
      </View>
      <Button
        label="Open in YouTube"
        variant="line"
        icon={{ ios: 'arrow.up.right', android: 'open_in_new' }}
        onPress={() => WebBrowser.openBrowserAsync(`https://www.youtube.com/watch?v=${id}`)}
      />
    </ScrollView>
  );
}
