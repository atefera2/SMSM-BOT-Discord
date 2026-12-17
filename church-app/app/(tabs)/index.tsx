import { Image } from 'expo-image';
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { Linking, StyleSheet, Text, View } from 'react-native';

import { Body, Button, Card, Divider, Eyebrow, H2, H3, Muted, Note, Row, Screen } from '@/components/ui';
import { church, youtube } from '@/constants/church';
import { brand, font } from '@/constants/theme';
import { useLoad } from '@/hooks/useLoad';
import { useTheme } from '@/hooks/useTheme';
import { currentTopic, getAnnouncements, getYouthTopics } from '@/lib/data';
import { dayLabel, nextService, timeLabel } from '@/lib/schedule';

export default function Home() {
  const { c } = useTheme();
  const news = useLoad(getAnnouncements);
  const youth = useLoad(getYouthTopics);
  const next = nextService();
  const topic = youth.data ? currentTopic(youth.data.data) : undefined;
  const refresh = () => {
    news.refresh();
    youth.refresh();
  };

  return (
    <Screen refreshing={news.refreshing} onRefresh={refresh}>
      <View style={styles.brand}>
        <Image source={require('@/assets/images/logo.png')} style={styles.logo} accessibilityIgnoresInvertColors />
        <Text style={[styles.brandName, { color: c.ink }]}>{church.name}</Text>
      </View>

      <View style={styles.hero}>
        <Image source={require('@/assets/images/photos/hero-sanctuary.jpg')} style={StyleSheet.absoluteFill} contentFit="cover" />
        <View style={[StyleSheet.absoluteFill, styles.shade]} />
        <View style={styles.heroText}>
          <Text style={styles.heroEyebrow}>Coptic Orthodox Church</Text>
          <Text accessibilityRole="header" style={styles.heroTitle}>
            Coming together as one family.
          </Text>
          <Button
            label="Watch live"
            icon={{ ios: 'play.fill', android: 'play_circle' }}
            onPress={() => WebBrowser.openBrowserAsync(youtube.liveUrl)}
            accessibilityHint="Opens the church's live stream on YouTube"
            style={{ alignSelf: 'flex-start', marginTop: 16 }}
          />
        </View>
      </View>

      <Card>
        <Eyebrow>Next service</Eyebrow>
        <H2>{next.service.title}</H2>
        <Body style={{ marginTop: 4 }}>
          {dayLabel(next.at)} · {timeLabel(next.at)}
        </Body>
        <Muted>{next.service.note}</Muted>
        <Divider />
        <Row
          title="Directions"
          subtitle={church.address}
          icon={{ ios: 'mappin.and.ellipse', android: 'location_on' }}
          onPress={() => Linking.openURL(church.mapsUrl)}
        />
      </Card>

      {topic ? (
        <Card tone="parchment">
          <Eyebrow>This week at youth</Eyebrow>
          <H3>{topic.title}</H3>
          <Muted style={{ marginTop: 2 }}>{topic.reading} · Thursday 7:30 PM</Muted>
          <Button label="Open topic" variant="line" onPress={() => router.navigate('/youth')} style={{ alignSelf: 'flex-start', marginTop: 14 }} />
        </Card>
      ) : null}

      <H2 style={{ marginTop: 10 }}>Announcements</H2>
      {news.error ? <Muted>Announcements couldn’t load. Pull down to try again.</Muted> : null}
      {news.data?.data.map((a) => (
        <Card key={a.id}>
          <H3>{a.title}</H3>
          <Body style={{ marginTop: 6 }}>{a.body}</Body>
        </Card>
      ))}

      <Card>
        <Row title="Contact us" subtitle="Festival or general questions" icon={{ ios: 'envelope', android: 'mail' }} onPress={() => router.push('/contact')} />
        <Divider />
        <Row title="Visit the website" subtitle="stmarystmoses.com" icon={{ ios: 'globe', android: 'language' }} onPress={() => WebBrowser.openBrowserAsync(church.website)} />
        <Divider />
        <Row title="Facebook" subtitle="@smsmcoc" icon={{ ios: 'person.2', android: 'group' }} onPress={() => Linking.openURL(church.facebook)} />
      </Card>

      {news.data?.source === 'preview' ? <Note>Preview content from the Dec 16 announcements. Connect Supabase to post live updates.</Note> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 2 },
  logo: { width: 32, height: 32, borderRadius: 16 },
  brandName: { fontFamily: font.semibold, fontSize: 16 },
  hero: { height: 340, borderRadius: 24, overflow: 'hidden', justifyContent: 'flex-end', backgroundColor: brand.maroonDeep },
  shade: { backgroundColor: 'rgba(20,0,0,0.45)' },
  heroText: { padding: 22 },
  heroEyebrow: { fontFamily: font.semibold, fontSize: 14, color: brand.goldHi, marginBottom: 6 },
  heroTitle: { fontFamily: font.medium, fontSize: 30, lineHeight: 35, letterSpacing: -0.5, color: '#FFFFFF' },
});
