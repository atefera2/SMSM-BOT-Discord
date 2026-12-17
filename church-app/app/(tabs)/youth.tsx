import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { Body, Card, Divider, Eyebrow, H2, H3, Muted, Note, Scripture, Screen } from '@/components/ui';
import { font } from '@/constants/theme';
import { useLoad } from '@/hooks/useLoad';
import { useTheme } from '@/hooks/useTheme';
import { currentTopic, getYouthTopics, type YouthTopic } from '@/lib/data';

const dateLabel = (ymd: string) => {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
};

function Questions({ topic }: { topic: YouthTopic }) {
  const { c } = useTheme();
  if (!topic.questions?.length) return null;
  return (
    <View style={{ gap: 10 }}>
      <Eyebrow>To talk about</Eyebrow>
      {topic.questions.map((q, i) => (
        <View key={i} style={styles.q}>
          <Body style={[styles.qNum, { color: c.tint }]}>{i + 1}</Body>
          <Body style={{ flex: 1 }}>{q}</Body>
        </View>
      ))}
    </View>
  );
}

function Past({ topic }: { topic: YouthTopic }) {
  const { c } = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <Card>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(!open)}
        style={styles.pastHead}>
        <View style={{ flex: 1 }}>
          <Muted>{dateLabel(topic.meeting_date)}</Muted>
          <H3>{topic.title}</H3>
          <Muted>{topic.reading}</Muted>
        </View>
        <Icon ios={open ? 'chevron.up' : 'chevron.down'} android={open ? 'expand_less' : 'expand_more'} size={18} color={c.muted} />
      </Pressable>
      {open ? (
        <View style={{ marginTop: 12, gap: 14 }}>
          <Body>{topic.summary}</Body>
          <Questions topic={topic} />
        </View>
      ) : null}
    </Card>
  );
}

export default function Youth() {
  const { c } = useTheme();
  const { data, error, loading, refreshing, refresh } = useLoad(getYouthTopics);
  const topics = data?.data ?? [];
  const now = currentTopic(topics);
  const past = topics.filter((t) => t !== now);

  return (
    <Screen eyebrow="Youth meeting" title="Thursdays, 7:30 PM." refreshing={refreshing} onRefresh={refresh}>
      {loading ? <ActivityIndicator color={c.tint} style={{ marginTop: 30 }} /> : null}
      {error && !data ? <Muted>Topics couldn’t load. Pull down to try again.</Muted> : null}

      {now ? (
        <Card tone="parchment" style={{ gap: 14 }}>
          <View>
            <Eyebrow>This week · {dateLabel(now.meeting_date)}</Eyebrow>
            <H2>{now.title}</H2>
          </View>
          {now.verse ? <Scripture cite={now.reading}>“{now.verse}”</Scripture> : <Muted>Reading: {now.reading}</Muted>}
          <Body>{now.summary}</Body>
          <Divider />
          <Questions topic={now} />
        </Card>
      ) : data ? (
        <Card>
          <H3>No topic posted yet.</H3>
          <Muted style={{ marginTop: 4 }}>The youth servants post each week’s topic before Thursday.</Muted>
        </Card>
      ) : null}

      {past.length ? <H2 style={{ marginTop: 10 }}>Past topics</H2> : null}
      {past.map((t) => (
        <Past key={t.id} topic={t} />
      ))}

      {data?.source === 'preview' ? <Note>Preview content. Topics appear here once the tech team connects the app.</Note> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  q: { flexDirection: 'row', gap: 12 },
  qNum: { fontFamily: font.semibold, width: 18 },
  pastHead: { flexDirection: 'row', alignItems: 'center', gap: 12 },
});
