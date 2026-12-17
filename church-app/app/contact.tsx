import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Linking, Platform, ScrollView, TextInput, View } from 'react-native';

import { Body, Button, Chip, Eyebrow, Field, H2, Muted } from '@/components/ui';
import { church } from '@/constants/church';
import { space } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import { sendInquiry, type InquiryKind } from '@/lib/data';

const topics: Record<InquiryKind, string[]> = {
  festival: ['Volunteering', 'Vendor or booth', 'Sponsorship', 'Other'],
  general: ['New to the church', 'Prayer request', 'Sacraments', 'Other'],
};

const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());

export default function Contact() {
  const { c } = useTheme();
  const [kind, setKind] = useState<InquiryKind>('general');
  const [topic, setTopic] = useState(topics.general[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [trap, setTrap] = useState(''); // left empty by people; filled by bots
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const ready = name.trim() && emailOk(email) && message.trim().length >= 5;

  const pick = (k: InquiryKind) => {
    setKind(k);
    setTopic(topics[k][0]);
  };

  const mailto = () => {
    const subject = `${kind === 'festival' ? 'Festival' : 'General'}: ${topic}`;
    const body = `${message}\n\n${name}\n${email}`;
    return Linking.openURL(`mailto:${church.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  const send = async () => {
    if (trap) return setState('sent');
    setState('sending');
    try {
      const result = await sendInquiry({ kind, topic, name: name.trim(), email: email.trim(), message: message.trim() });
      if (result === 'not-configured') {
        await mailto();
        setState('idle');
        return;
      }
      setState('sent');
    } catch {
      setState('error');
    }
  };

  if (state === 'sent') {
    return (
      <View style={{ flex: 1, backgroundColor: c.bg, padding: space.page, justifyContent: 'center', gap: 10 }}>
        <Eyebrow>Sent</Eyebrow>
        <H2>Thank you, {name.trim().split(' ')[0] || 'friend'}.</H2>
        <Body>Someone from the church will reply to {email.trim()} soon.</Body>
        <Button label="Done" onPress={() => router.back()} style={{ marginTop: 14 }} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        style={{ flex: 1, backgroundColor: c.bg }}
        contentContainerStyle={{ padding: space.page, gap: 18, paddingBottom: 48 }}
        keyboardShouldPersistTaps="handled">
        <Muted>Questions about the festival or the church? Send a note and the right person will get back to you.</Muted>

        <View style={{ gap: 8 }}>
          <Eyebrow>About</Eyebrow>
          <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: 8 }}>
            <Chip label="General" selected={kind === 'general'} onPress={() => pick('general')} />
            <Chip label="Festival" selected={kind === 'festival'} onPress={() => pick('festival')} />
          </View>
          <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
            {topics[kind].map((t) => (
              <Chip key={t} label={t} selected={topic === t} onPress={() => setTopic(t)} />
            ))}
          </View>
        </View>

        <Field label="Name" value={name} onChangeText={setName} autoComplete="name" textContentType="name" />
        <Field
          label="Email"
          value={email}
          onChangeText={setEmail}
          autoComplete="email"
          textContentType="emailAddress"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Field label="Message" value={message} onChangeText={setMessage} multiline />

        {/* Hidden from people and screen readers; bots fill it in. */}
        <TextInput
          value={trap}
          onChangeText={setTrap}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={{ position: 'absolute', width: 1, height: 1, opacity: 0 }}
          tabIndex={-1}
        />

        {state === 'error' ? <Muted style={{ color: c.tint }}>That didn’t send. Check your connection and try again, or email {church.email}.</Muted> : null}

        <Button label={state === 'sending' ? 'Sending…' : 'Send'} disabled={!ready || state === 'sending'} onPress={send} />
        <Muted style={{ textAlign: 'center' }}>Or email {church.email}</Muted>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
