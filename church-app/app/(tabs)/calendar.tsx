import { ActivityIndicator, Linking, StyleSheet, View } from 'react-native';

import { Body, Button, Card, Divider, Eyebrow, Muted, Note, Screen } from '@/components/ui';
import { calendar, church } from '@/constants/church';
import { font } from '@/constants/theme';
import { useLoad } from '@/hooks/useLoad';
import { useTheme } from '@/hooks/useTheme';
import { getEvents } from '@/lib/data';
import type { ChurchEvent } from '@/lib/ics';
import { dayLabel, timeLabel } from '@/lib/schedule';

function group(events: ChurchEvent[]) {
  const days = new Map<string, ChurchEvent[]>();
  for (const e of events) {
    const key = e.start.toDateString();
    days.set(key, [...(days.get(key) ?? []), e]);
  }
  return [...days.values()];
}

export default function Calendar() {
  const { c } = useTheme();
  const { data, error, loading, refreshing, refresh } = useLoad(() => getEvents(60));
  const days = data ? group(data.data) : [];

  return (
    <Screen eyebrow="Calendar" title="What's coming up." refreshing={refreshing} onRefresh={refresh}>
      <Button
        label="Add to my calendar"
        variant="line"
        icon={{ ios: 'calendar.badge.plus', android: 'event_available' }}
        accessibilityHint="Subscribes your phone's calendar to the church calendar"
        onPress={() => Linking.openURL(calendar.subscribeUrl)}
      />

      {loading ? <ActivityIndicator color={c.tint} style={{ marginTop: 30 }} /> : null}
      {error && !data ? <Muted>The calendar couldn’t load. Pull down to try again.</Muted> : null}

      {days.map((events) => (
        <View key={events[0].start.toDateString()} style={{ gap: 8 }}>
          <Eyebrow style={{ marginTop: 6 }}>{dayLabel(events[0].start)}</Eyebrow>
          <Card style={{ paddingVertical: 6 }}>
            {events.map((e, i) => (
              <View key={e.id}>
                {i > 0 ? <Divider /> : null}
                <View style={styles.event}>
                  <Body style={[styles.time, { color: c.tint }]}>{e.allDay ? 'All day' : timeLabel(e.start)}</Body>
                  <View style={{ flex: 1 }}>
                    <Body style={{ fontFamily: font.medium }}>{e.title}</Body>
                    {e.location ? <Muted>{e.location}</Muted> : null}
                    {e.description ? <Muted numberOfLines={2}>{e.description}</Muted> : null}
                  </View>
                </View>
              </View>
            ))}
          </Card>
        </View>
      ))}

      {data?.source === 'schedule' ? (
        <Note>Showing the regular weekly schedule. Check {church.website.replace('https://www.', '')} for changes.</Note>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  event: { flexDirection: 'row', gap: 14, paddingVertical: 8 },
  time: { fontFamily: font.medium, width: 76 },
});
