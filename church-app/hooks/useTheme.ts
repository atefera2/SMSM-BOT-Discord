import { useColorScheme } from '@/components/useColorScheme';
import { palette } from '@/constants/theme';

export function useTheme() {
  const scheme = useColorScheme();
  return { scheme, c: palette[scheme] };
}
