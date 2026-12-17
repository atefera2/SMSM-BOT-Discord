import { Alice_400Regular } from '@expo-google-fonts/alice';
import { WorkSans_400Regular, WorkSans_500Medium, WorkSans_600SemiBold } from '@expo-google-fonts/work-sans';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { font, palette } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = { anchor: '(tabs)' };

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({ WorkSans_400Regular, WorkSans_500Medium, WorkSans_600SemiBold, Alice_400Regular });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;
  return <RootNav />;
}

function RootNav() {
  const { scheme } = useTheme();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const c = palette[scheme];
  const theme = {
    ...base,
    colors: { ...base.colors, primary: c.tint, background: c.bg, card: c.bg, text: c.ink, border: c.line },
    fonts: {
      regular: { fontFamily: font.regular, fontWeight: '400' as const },
      medium: { fontFamily: font.medium, fontWeight: '500' as const },
      bold: { fontFamily: font.semibold, fontWeight: '600' as const },
      heavy: { fontFamily: font.semibold, fontWeight: '600' as const },
    },
  };

  return (
    <ThemeProvider value={theme}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShadowVisible: false, headerTintColor: c.tint, headerTitleStyle: { fontFamily: font.medium } }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="sermon/[id]" options={{ title: 'Sermon', headerBackTitle: 'Sermons' }} />
        <Stack.Screen name="contact" options={{ title: 'Contact us', presentation: 'modal' }} />
      </Stack>
    </ThemeProvider>
  );
}
