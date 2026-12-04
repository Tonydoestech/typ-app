import { router } from 'expo-router';
import { ReactNode } from 'react';
import { Pressable, ScrollView, StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fonts, space } from '@/theme';

/** Every screen: cream background, safe-area top padding, 18px gutters. */
export function Screen({ children, scroll = true }: { children: ReactNode; scroll?: boolean }) {
  const insets = useSafeAreaInsets();
  const pad = { paddingTop: insets.top + 12, paddingHorizontal: space.gutter, paddingBottom: 24 };
  if (!scroll) return <View style={[styles.screen, pad]}>{children}</View>;
  return (
    <ScrollView style={styles.screen} contentContainerStyle={pad} showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  );
}

/** Big wide headline. Pass `hl` to highlight part of it in turquoise. */
export function H1({ before, hl, after, size = 27 }: { before?: string; hl?: string; after?: string; size?: number }) {
  return (
    <Text style={[styles.h1, { fontSize: size, lineHeight: size * 1.15 }]} accessibilityRole="header">
      {before}
      {hl ? <Text style={styles.hl}>{hl}</Text> : null}
      {after}
    </Text>
  );
}

export function H2({ children, action, onAction }: { children: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.h2Row}>
      <Text style={styles.h2} accessibilityRole="header">{children}</Text>
      {action ? (
        <Pressable onPress={onAction} hitSlop={10} accessibilityRole="link">
          <Text style={styles.link}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function Muted({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.muted, style]}>{children}</Text>;
}

type BtnKind = 'primary' | 'dark' | 'ghost' | 'ghostLight';
export function Button({ title, onPress, kind = 'primary', block, style }: { title: string; onPress: () => void; kind?: BtnKind; block?: boolean; style?: StyleProp<ViewStyle> }) {
  const bg = kind === 'primary' ? colors.cyan : kind === 'dark' ? colors.navy : 'transparent';
  const fg = kind === 'dark' || kind === 'ghostLight' ? colors.white : colors.navy;
  const border = kind === 'ghostLight' ? colors.white : colors.navy;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.btn, { backgroundColor: bg, borderColor: border, opacity: pressed ? 0.75 : 1 }, block && styles.block, style]}
    >
      <Text style={[styles.btnText, { color: fg }]}>{title}</Text>
    </Pressable>
  );
}

export function Card({ children, onPress, style }: { children: ReactNode; onPress?: () => void; style?: StyleProp<ViewStyle> }) {
  if (!onPress) return <View style={[styles.card, style]}>{children}</View>;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, style, pressed && { opacity: 0.8 }]}>
      {children}
    </Pressable>
  );
}

export function Pill({ children }: { children: string }) {
  return <Text style={styles.pill}>{children}</Text>;
}

export function BackButton({ label = 'Back', to }: { label?: string; to?: string }) {
  return (
    <Pressable
      onPress={() => (to ? router.navigate(to as never) : router.canGoBack() ? router.back() : router.navigate('/'))}
      hitSlop={10}
      accessibilityRole="button"
      style={styles.back}
    >
      <Text style={styles.backText}>‹ {label}</Text>
    </Pressable>
  );
}

/** A row in a menu list: label on the left, › on the right. */
export function MenuRow({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.menuRow, pressed && { opacity: 0.6 }]} accessibilityRole="button">
      <Text style={styles.menuText} numberOfLines={1}>{label}</Text>
      <Text style={styles.menuText}>›</Text>
    </Pressable>
  );
}

export const Gap = ({ h = 10 }: { h?: number }) => <View style={{ height: h }} />;

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  h1: { fontFamily: fonts.head, color: colors.ink, letterSpacing: -0.3 },
  hl: { color: colors.cyan, textDecorationLine: 'underline', textDecorationColor: colors.cyan },
  h2Row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 22, marginBottom: 10 },
  h2: { fontFamily: fonts.head, fontSize: 16, color: colors.ink },
  link: { fontFamily: fonts.semibold, fontSize: 13, color: colors.ink, textDecorationLine: 'underline', textDecorationColor: colors.cyan },
  muted: { fontFamily: fonts.body, color: colors.muted, fontSize: 14, lineHeight: 20 },
  btn: { borderWidth: 2, borderRadius: 2, paddingVertical: 11, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center' },
  btnText: { fontFamily: fonts.semibold, fontSize: 15 },
  block: { alignSelf: 'stretch' },
  card: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, padding: 13 },
  pill: { alignSelf: 'flex-start', fontFamily: fonts.semibold, fontSize: 11, color: colors.ink, paddingVertical: 3, paddingHorizontal: 8, backgroundColor: colors.cyanSoft, borderWidth: 1, borderColor: colors.navy, marginRight: 4, overflow: 'hidden' },
  back: { alignSelf: 'flex-start', marginBottom: 12, paddingVertical: 2 },
  backText: { fontFamily: fonts.semibold, fontSize: 15, color: colors.ink },
  menuRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 2, borderBottomWidth: 1, borderBottomColor: colors.line, gap: 12 },
  menuText: { fontFamily: fonts.medium, fontSize: 15, color: colors.ink, flexShrink: 1 },
  meta: { fontFamily: fonts.body, fontSize: 12.5, color: colors.muted, marginTop: 3 },
});
