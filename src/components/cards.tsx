import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import type { NewsItem, TypEvent } from '@/content/types';
import { dateParts, fmtNewsDate, fmtTime, isOnline } from '@/lib/dates';
import { colors, fonts } from '@/theme';
import { Card, styles as ui } from './ui';

export function DateBox({ date }: { date: string }) {
  const p = dateParts(date);
  return (
    <View style={s.date}>
      <Text style={s.dateMon}>{p.mon}</Text>
      <Text style={s.dateDay}>{p.d}</Text>
    </View>
  );
}

export function EventCard({ event, onPress }: { event: TypEvent; onPress: () => void }) {
  const p = dateParts(event.date);
  return (
    <Card onPress={onPress} style={s.ev}>
      <DateBox date={event.date} />
      <View style={{ flex: 1 }}>
        <Text style={s.evTitle} numberOfLines={2}>{event.title}</Text>
        <Text style={ui.meta} numberOfLines={1}>
          {p.dow} · {fmtTime(event.time)} · {isOnline(event) ? 'Online' : event.venue}
        </Text>
      </View>
    </Card>
  );
}

export function NewsCard({ item, onPress }: { item: NewsItem; onPress: () => void }) {
  return (
    <Card onPress={onPress}>
      <View style={s.nrow}>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={s.cat}>{item.category}</Text>
          <Text style={s.newsTitle} numberOfLines={3}>{item.title}</Text>
          <Text style={s.newsMeta}>{fmtNewsDate(item.date)}</Text>
        </View>
        {item.image ? (
          <Image source={item.image} style={s.thumb} contentFit="cover" contentPosition="center" transition={150} accessibilityIgnoresInvertColors />
        ) : null}
      </View>
    </Card>
  );
}

const s = StyleSheet.create({
  ev: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  date: { width: 52, height: 56, backgroundColor: colors.cyan, borderWidth: 2, borderColor: colors.navy, alignItems: 'center', justifyContent: 'center' },
  dateMon: { fontFamily: fonts.bold, fontSize: 10.5, letterSpacing: 0.6, textTransform: 'uppercase', color: colors.navy },
  dateDay: { fontFamily: fonts.head, fontSize: 20, lineHeight: 22, color: colors.navy },
  evTitle: { fontFamily: fonts.semibold, fontSize: 15, lineHeight: 19, color: colors.ink },
  nrow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  cat: { alignSelf: 'flex-start', fontFamily: fonts.bold, fontSize: 10.5, letterSpacing: 0.6, textTransform: 'uppercase', backgroundColor: colors.cyanSoft, color: colors.ink, paddingVertical: 2, paddingHorizontal: 6, overflow: 'hidden' },
  newsTitle: { fontFamily: fonts.semibold, fontSize: 15, lineHeight: 19.5, color: colors.ink, marginTop: 6, marginBottom: 2 },
  newsMeta: { fontFamily: fonts.body, fontSize: 12.5, color: colors.ink, opacity: 0.7 },
  // Fixed 4:3 thumbnail, cropped to fill
  thumb: { width: 88, aspectRatio: 4 / 3, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.white },
});
