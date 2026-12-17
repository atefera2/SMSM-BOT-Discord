import { router, Stack } from 'expo-router';
import { View } from 'react-native';

import { Button, H2, Muted } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';

export default function NotFoundScreen() {
  const { c } = useTheme();
  return (
    <>
      <Stack.Screen options={{ title: 'Not found' }} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 10, backgroundColor: c.bg }}>
        <H2>This page isn’t here.</H2>
        <Muted style={{ textAlign: 'center' }}>It may have moved. Head back home to find what you need.</Muted>
        <Button label="Go home" onPress={() => router.replace('/')} style={{ marginTop: 10 }} />
      </View>
    </>
  );
}
