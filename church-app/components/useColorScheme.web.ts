import { useColorScheme as useColorSchemeCore } from 'react-native';

// The web build is a single-page app (no server rendering), so it can follow the browser's setting.
export const useColorScheme = (): 'light' | 'dark' => (useColorSchemeCore() === 'dark' ? 'dark' : 'light');
