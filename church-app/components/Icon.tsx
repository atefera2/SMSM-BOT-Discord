import { SymbolView, type AndroidSymbol, type SFSymbol } from 'expo-symbols';
import type { ColorValue } from 'react-native';

/** One icon: an SF Symbol on iPhone, a Material Symbol on Android and web. */
export function Icon({ ios, android, size = 22, color }: { ios: SFSymbol; android: AndroidSymbol; size?: number; color: ColorValue }) {
  return <SymbolView name={{ ios, android, web: android }} tintColor={color} size={size} />;
}
