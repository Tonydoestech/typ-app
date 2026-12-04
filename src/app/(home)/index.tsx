import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { openInApp, useActions } from '@/components/actions';
import { EventCard, NewsCard } from '@/components/cards';
import { SponsorStrip } from '@/components/SponsorStrip';
import { Button, Card, Gap, H2, Muted, Screen, styles as ui } from '@/components/ui';
import { LINKS } from '@/content/static';
import { useContent } from '@/content/store';
import { fmtEventShort, isOnline } from '@/lib/dates';
import { colors, fonts } from '@/theme';

export default function Home() {
  const { upcoming, content } = useContent();
  const { addToCalendar } = useActions();
  const next = upcoming[0];

  return (
    <Screen>
      <View style={s.topline}>
        <Image source={require('../../../assets/brand/typ-mark.png')} style={s.mark} accessibilityLabel="Tucson Young Professionals" />
      </View>

      {next ? (
        <Pressable style={s.next} onPress={() => router.push(`/event/${next.slug}`)} accessibilityRole="button">
          <Text style={s.label}>Next up</Text>
          <Text style={s.nextTitle}>{next.title}</Text>
          <Text style={s.nextMeta}>{fmtEventShort(next)} · {isOnline(next) ? 'Online' : next.venue}</Text>
          <View style={s.row}>
            <Button title="Add to calendar" onPress={() => addToCalendar(next)} />
            <Button title="Details" kind="ghostLight" onPress={() => router.push(`/event/${next.slug}`)} />
          </View>
        </Pressable>
      ) : (
        <Card>
          <Text style={s.emptyTitle}>New events are on the way</Text>
          <Muted>Check back soon, or see what TYP has been up to.</Muted>
          <Gap />
          <Button title="See past events" kind="ghost" onPress={() => router.navigate('/events')} />
        </Card>
      )}

      {upcoming.length > 1 && (
        <>
          <H2 action="See all" onAction={() => router.navigate('/events')}>Also coming up</H2>
          <View style={s.list}>
            {upcoming.slice(1, 3).map((e) => (
              <EventCard key={e.slug} event={e} onPress={() => router.push(`/event/${e.slug}`)} />
            ))}
          </View>
        </>
      )}

      <H2 action="See all" onAction={() => router.navigate('/news')}>Latest news</H2>
      <View style={s.list}>
        {content.news.slice(0, 2).map((n) => (
          <NewsCard key={n.slug} item={n} onPress={() => router.push(`/article/${n.slug}`)} />
        ))}
      </View>

      <View style={s.spHead}>
        <Text style={s.spLabel}>OUR SPONSORS</Text>
        <Pressable onPress={() => openInApp(LINKS.becomeSponsor)} hitSlop={8} accessibilityRole="link">
          <Text style={[ui.link, { fontSize: 12 }]}>Become a sponsor</Text>
        </Pressable>
      </View>
      <SponsorStrip />
    </Screen>
  );
}

const s = StyleSheet.create({
  topline: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  mark: { width: 44, height: 44 },
  next: { backgroundColor: colors.navy, padding: 16 },
  label: { fontFamily: fonts.bold, fontSize: 11, letterSpacing: 1.1, textTransform: 'uppercase', color: colors.cyan },
  nextTitle: { fontFamily: fonts.head, fontSize: 18, lineHeight: 22, color: colors.white, marginTop: 6, marginBottom: 4 },
  nextMeta: { fontFamily: fonts.body, fontSize: 12.5, color: 'rgba(255,255,255,0.75)' },
  row: { flexDirection: 'row', gap: 8, marginTop: 12 },
  list: { gap: 8 },
  emptyTitle: { fontFamily: fonts.head, fontSize: 16, color: colors.ink, marginBottom: 4 },
  spHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 22 },
  spLabel: { fontFamily: fonts.bold, fontSize: 11, letterSpacing: 1.1, color: colors.muted },
});
