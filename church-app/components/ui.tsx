import type { ReactNode } from 'react';
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { brand, font, radius, space } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

/* ---------- Text ---------- */

type TProps = { children: ReactNode; style?: StyleProp<TextStyle>; numberOfLines?: number };

export function Title({ children, style }: TProps) {
  const { c } = useTheme();
  return <Text accessibilityRole="header" style={[s.title, { color: c.ink }, style]}>{children}</Text>;
}
export function H2({ children, style, numberOfLines }: TProps) {
  const { c } = useTheme();
  return <Text accessibilityRole="header" numberOfLines={numberOfLines} style={[s.h2, { color: c.ink }, style]}>{children}</Text>;
}
export function H3({ children, style, numberOfLines }: TProps) {
  const { c } = useTheme();
  return <Text numberOfLines={numberOfLines} style={[s.h3, { color: c.ink }, style]}>{children}</Text>;
}
export function Body({ children, style, numberOfLines }: TProps) {
  const { c } = useTheme();
  return <Text numberOfLines={numberOfLines} style={[s.body, { color: c.ink }, style]}>{children}</Text>;
}
export function Muted({ children, style, numberOfLines }: TProps) {
  const { c } = useTheme();
  return <Text numberOfLines={numberOfLines} style={[s.muted, { color: c.muted }, style]}>{children}</Text>;
}
export function Eyebrow({ children, style }: TProps) {
  const { c } = useTheme();
  return <Text style={[s.eyebrow, { color: c.eyebrow }, style]}>{children}</Text>;
}
export function Scripture({ children, cite, style }: TProps & { cite?: string }) {
  const { c } = useTheme();
  return (
    <View style={style as StyleProp<ViewStyle>}>
      <Text style={[s.scripture, { color: c.ink }]}>{children}</Text>
      {cite ? <Text style={[s.cite, { color: c.eyebrow }]}>{cite}</Text> : null}
    </View>
  );
}

/* ---------- Layout ---------- */

/** A scrolling page with a large title, like the website's page heroes. */
export function Screen({
  eyebrow,
  title,
  children,
  refreshing,
  onRefresh,
  right,
}: {
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  refreshing?: boolean;
  onRefresh?: () => void;
  right?: ReactNode;
}) {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: c.bg }}
      contentContainerStyle={{ paddingTop: insets.top + 18, paddingBottom: 40, paddingHorizontal: space.page, gap: space.gap }}
      refreshControl={onRefresh ? <RefreshControl refreshing={!!refreshing} onRefresh={onRefresh} tintColor={c.tint} /> : undefined}>
      {title ? (
        <View style={s.header}>
          <View style={{ flex: 1 }}>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            <Title>{title}</Title>
          </View>
          {right}
        </View>
      ) : null}
      {children}
    </ScrollView>
  );
}

export function Card({ children, style, tone = 'card' }: { children: ReactNode; style?: StyleProp<ViewStyle>; tone?: 'card' | 'parchment' }) {
  const { c, scheme } = useTheme();
  return (
    <View
      style={[
        s.card,
        { backgroundColor: tone === 'parchment' ? c.parchment : c.card },
        scheme === 'light' ? s.shadow : { borderWidth: StyleSheet.hairlineWidth, borderColor: c.line },
        style,
      ]}>
      {children}
    </View>
  );
}

export function Divider() {
  const { c } = useTheme();
  return <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: c.line, marginVertical: 14 }} />;
}

/* ---------- Controls ---------- */

type Variant = 'red' | 'line' | 'gold';

export function Button({
  label,
  onPress,
  variant = 'red',
  icon,
  disabled,
  accessibilityHint,
  style,
}: {
  label: string;
  onPress: () => void;
  variant?: Variant;
  icon?: { ios: Parameters<typeof Icon>[0]['ios']; android: Parameters<typeof Icon>[0]['android'] };
  disabled?: boolean;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const { c } = useTheme();
  const bg = variant === 'red' ? brand.maroon : variant === 'gold' ? brand.gold : 'transparent';
  const fg = variant === 'red' ? '#FFFFFF' : variant === 'gold' ? '#2B1500' : c.ink;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.button,
        { backgroundColor: bg, opacity: disabled ? 0.5 : 1, transform: [{ scale: pressed ? 0.97 : 1 }] },
        variant === 'line' && { borderWidth: 1.5, borderColor: c.line },
        pressed && variant === 'red' && { backgroundColor: brand.maroonDeep },
        style,
      ]}>
      {icon ? <Icon ios={icon.ios} android={icon.android} size={18} color={fg} /> : null}
      <Text style={[s.buttonText, { color: fg }]}>{label}</Text>
    </Pressable>
  );
}

export function Chip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const { c } = useTheme();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[s.chip, { backgroundColor: selected ? brand.maroon : c.fill }]}>
      <Text style={[s.chipText, { color: selected ? '#FFFFFF' : c.ink }]}>{label}</Text>
    </Pressable>
  );
}

export function Field({ label, ...props }: TextInputProps & { label: string }) {
  const { c } = useTheme();
  return (
    <View style={{ gap: 6 }}>
      <Text style={[s.label, { color: c.muted }]}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={c.muted}
        {...props}
        style={[s.field, { backgroundColor: c.fill, color: c.ink }, props.multiline && { minHeight: 120, textAlignVertical: 'top' }]}
      />
    </View>
  );
}

/** A tappable row: icon, title, subtitle, chevron. */
export function Row({
  title,
  subtitle,
  onPress,
  icon,
}: {
  title: string;
  subtitle?: string;
  onPress: () => void;
  icon?: { ios: Parameters<typeof Icon>[0]['ios']; android: Parameters<typeof Icon>[0]['android'] };
}) {
  const { c } = useTheme();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [s.row, { opacity: pressed ? 0.6 : 1 }]}>
      {icon ? (
        <View style={[s.rowIcon, { backgroundColor: c.fill }]}>
          <Icon ios={icon.ios} android={icon.android} size={18} color={c.tint} />
        </View>
      ) : null}
      <View style={{ flex: 1 }}>
        <Body style={{ fontFamily: font.medium }}>{title}</Body>
        {subtitle ? <Muted>{subtitle}</Muted> : null}
      </View>
      <Icon ios="chevron.right" android="chevron_right" size={16} color={c.muted} />
    </Pressable>
  );
}

/** A quiet one-line note, e.g. "Preview content". */
export function Note({ children }: { children: ReactNode }) {
  const { c } = useTheme();
  return <Text style={[s.note, { color: c.muted }]}>{children}</Text>;
}

/* ---------- Styles ---------- */

const s = StyleSheet.create({
  title: { fontFamily: font.medium, fontSize: 34, lineHeight: 39, letterSpacing: -0.6 },
  h2: { fontFamily: font.medium, fontSize: 24, lineHeight: 29, letterSpacing: -0.4 },
  h3: { fontFamily: font.medium, fontSize: 18, lineHeight: 23, letterSpacing: -0.2 },
  body: { fontFamily: font.regular, fontSize: 16, lineHeight: 23 },
  muted: { fontFamily: font.regular, fontSize: 14.5, lineHeight: 20 },
  eyebrow: { fontFamily: font.semibold, fontSize: 14, marginBottom: 4 },
  scripture: { fontFamily: font.scripture, fontSize: 20, lineHeight: 27 },
  cite: { fontFamily: font.medium, fontSize: 13.5, marginTop: 8 },
  header: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 6, gap: 12 },
  card: { borderRadius: radius.card, padding: 20 },
  shadow: {
    shadowColor: '#3C0000',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
  },
  button: {
    minHeight: 48,
    borderRadius: radius.button,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonText: { fontFamily: font.medium, fontSize: 16.5 },
  chip: { minHeight: 38, paddingHorizontal: 16, borderRadius: radius.button, justifyContent: 'center' },
  chipText: { fontFamily: font.medium, fontSize: 14.5 },
  label: { fontFamily: font.medium, fontSize: 13.5 },
  field: { fontFamily: font.regular, fontSize: 16, borderRadius: radius.field, paddingHorizontal: 14, paddingVertical: 12, minHeight: 48 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 56, paddingVertical: 6 },
  rowIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  note: { fontFamily: font.regular, fontSize: 12.5, textAlign: 'center' },
});
