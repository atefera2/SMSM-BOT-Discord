import { Image } from 'expo-image';
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { Body, Button, Card, Eyebrow, H3, Muted, Screen } from '@/components/ui';
import { youtube } from '@/constants/church';
import { font, radius } from '@/constants/theme';
import { useLoad } from '@/hooks/useLoad';
import { useTheme } from '@/hooks/useTheme';
import { fetchSermons, type Sermon } from '@/lib/youtube';

const dateLabel = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

export default function Sermons() {
  const { c } = useTheme();
  const { data, error, loading, refreshing, refresh } = useLoad(fetchSermons);
  const [q, setQ] = useState('');
  const list = useMemo(
    () => (data ?? []).filter((s) => s.title.toLowerCase().includes(q.trim().toLowerCase())),
    [data, q],
  );

  const open = (s: Sermon) => router.push({ pathname: '/sermon/[id]', params: { id: s.id, title: s.title, published: s.published } });

  return (
    <Screen eyebrow="Sermons" title="Watch and listen." refreshing={refreshing} onRefresh={refresh}>
      <Card tone="parchment" style={styles.live}>
        <View style={{ flex: 1 }}>
          <Eyebrow>Sundays 8:30 AM</Eyebrow>
          <H3>The Divine Liturgy, live.</H3>
        </View>
        <Button label="Live" icon={{ ios: 'dot.radiowaves.left.and.right', android: 'live_tv' }} onPress={() => WebBrowser.openBrowserAsync(youtube.liveUrl)} />
      </Card>

      <View style={[styles.search, { backgroundColor: c.fill }]}>
        <Icon ios="magnifyingglass" android="search" size={18} color={c.muted} />
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder="Search sermons"
          placeholderTextColor={c.muted}
          accessibilityLabel="Search sermons"
          style={[styles.searchInput, { color: c.ink }]}
          returnKeyType="search"
        />
      </View>

      {loading ? <ActivityIndicator color={c.tint} style={{ marginTop: 30 }} /> : null}

      {error && !data ? (
        <Card>
          <H3>Sermons couldn’t load.</H3>
          <Muted style={{ marginTop: 4, marginBottom: 14 }}>Check your connection and pull down to try again, or watch on YouTube.</Muted>
          <Button label="Open YouTube channel" variant="line" onPress={() => WebBrowser.openBrowserAsync(youtube.channelUrl)} />
        </Card>
      ) : null}

      {list.map((s, i) => (
        <Pressable
          key={s.id}
          accessibilityRole="button"
          accessibilityLabel={`${s.title}, ${dateLabel(s.published)}`}
          onPress={() => open(s)}
          style={({ pressed }) => [i === 0 && !q ? styles.feature : styles.item, { opacity: pressed ? 0.7 : 1 }]}>
          <Image source={{ uri: s.thumbnail }} style={i === 0 && !q ? styles.featureThumb : styles.thumb} contentFit="cover" transition={200} />
          <View style={{ flex: 1, gap: 2 }}>
            {i === 0 && !q ? <Eyebrow>Latest</Eyebrow> : null}
            <Body style={{ fontFamily: font.medium }} numberOfLines={2}>
              {s.title}
            </Body>
            <Muted>{dateLabel(s.published)}</Muted>
          </View>
        </Pressable>
      ))}

      {data && !list.length ? <Muted>No sermons match “{q}”.</Muted> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  live: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  search: { flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: radius.field, paddingHorizontal: 14, minHeight: 44 },
  searchInput: { flex: 1, fontFamily: font.regular, fontSize: 16, paddingVertical: 10 },
  feature: { gap: 10, marginBottom: 8 },
  featureThumb: { width: '100%', aspectRatio: 16 / 9, borderRadius: 18 },
  item: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  thumb: { width: 128, aspectRatio: 16 / 9, borderRadius: 12 },
});
