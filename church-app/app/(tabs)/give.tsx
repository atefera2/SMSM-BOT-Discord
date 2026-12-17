import * as Clipboard from 'expo-clipboard';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';

import { Body, Button, Card, Divider, Eyebrow, H2, H3, Muted, Row, Scripture, Screen } from '@/components/ui';
import { giving } from '@/constants/church';
import { font } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

const steps = [
  'Open your bank’s app and choose Zelle (often under Pay or Transfer).',
  'Add the church’s email above as a new recipient.',
  `Check that the name reads “${giving.zelleName}”.`,
  'Enter your amount and a memo, like “Tithe” or “Chapel renovation”.',
  'Review and send. Your bank keeps the receipt.',
];

export default function Give() {
  const { c } = useTheme();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await Clipboard.setStringAsync(giving.zelleEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <Screen eyebrow="Give" title="Support the church.">
      <Scripture cite="2 Corinthians 9:7">God loves a cheerful giver.</Scripture>

      <Card style={{ gap: 14 }}>
        <View>
          <Eyebrow>Zelle · no fees</Eyebrow>
          <H2>Give with Zelle</H2>
          <Muted style={{ marginTop: 4 }}>Straight from your bank’s app. All of it reaches the church.</Muted>
        </View>

        <View style={[styles.payee, { backgroundColor: c.fill }]}>
          <Muted>Send to</Muted>
          <Text selectable style={[styles.email, { color: c.ink }]}>
            {giving.zelleEmail}
          </Text>
          <Muted style={{ marginTop: 6 }}>Name shown</Muted>
          <Text selectable style={[styles.name, { color: c.ink }]}>
            {giving.zelleName}
          </Text>
        </View>

        <Button
          label={copied ? 'Copied' : 'Copy Zelle email'}
          icon={copied ? { ios: 'checkmark', android: 'check' } : { ios: 'doc.on.doc', android: 'content_copy' }}
          onPress={copy}
        />
        <Button
          label="Open Zelle"
          variant="line"
          icon={{ ios: 'arrow.up.right', android: 'open_in_new' }}
          accessibilityHint="Opens Zelle with the church already filled in, where your bank supports it"
          onPress={() => Linking.openURL(giving.zelleUrl)}
        />
      </Card>

      <Card tone="parchment">
        <H3>How to give with Zelle</H3>
        <View style={{ gap: 12, marginTop: 12 }}>
          {steps.map((s, i) => (
            <View key={i} style={styles.step}>
              <View style={[styles.num, { borderColor: c.eyebrow }]}>
                <Text style={[styles.numText, { color: c.eyebrow }]}>{i + 1}</Text>
              </View>
              <Body style={{ flex: 1 }}>{s}</Body>
            </View>
          ))}
        </View>
        <Divider />
        <Row
          title="Printable Zelle guide"
          subtitle="One page PDF, for you or a family member"
          icon={{ ios: 'doc.richtext', android: 'picture_as_pdf' }}
          onPress={() => WebBrowser.openBrowserAsync(giving.guidePdfUrl)}
        />
      </Card>

      <Card>
        <Eyebrow>Other ways</Eyebrow>
        <Row
          title="PayPal or card"
          subtitle="Through the church’s PayPal page"
          icon={{ ios: 'creditcard', android: 'credit_card' }}
          onPress={() => WebBrowser.openBrowserAsync(giving.paypalUrl)}
        />
        <Divider />
        <Row
          title="In person"
          subtitle="Offering box on Sundays, or a check to the church"
          icon={{ ios: 'building.columns', android: 'account_balance' }}
          onPress={() => WebBrowser.openBrowserAsync('https://www.stmarystmoses.com/donate')}
        />
      </Card>

      <Muted style={{ textAlign: 'center' }}>Memo ideas: {giving.memoIdeas.join(' · ')}</Muted>
    </Screen>
  );
}

const styles = StyleSheet.create({
  payee: { borderRadius: 14, padding: 14 },
  email: { fontFamily: font.medium, fontSize: 18, marginTop: 2 },
  name: { fontFamily: font.medium, fontSize: 14.5, marginTop: 2 },
  step: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  num: { width: 26, height: 26, borderRadius: 13, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', marginTop: -1 },
  numText: { fontFamily: font.semibold, fontSize: 13 },
});
