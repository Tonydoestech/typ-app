import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { openInApp, useActions } from '@/components/actions';
import { BackButton, Button, Gap, H1, Muted, Pill, Screen } from '@/components/ui';
import { SITE } from '@/content/static';
import { useContent, useEventDetail } from '@/content/store';
import { dateParts, fmtTime, isOnline, isUpcoming } from '@/lib/dates';
import { colors, fonts, space } from '@/theme';

export default function EventScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { content } = useContent();
  const { addToCalendar, directions } = useActions();
  const event = content.events.find((e) => e.slug === slug);
  const { data: detail, failed } = useEventDetail(slug);
  const pageUrl = `${SITE}/event/${slug}`;

  if (!event) {
    return (
      <Screen>
        <BackButton />
        <H1 before="This event isn't listed anymore" size={22} />
        <Gap h={14} />
        <Button title="View on website" kind="ghost" block onPress={() => openInApp(pageUrl)} />
      </Screen>
    );
  }

  const p = dateParts(event.date);
  const upcoming = isUpcoming(event);
  const online = isOnline(event);
  const place = [event.venue, event.address].filter(Boolean).join(', ');
  const paragraphs = (detail?.paragraphs ?? []).slice(0, 8);

  return (
    <Screen>
      <BackButton />
      {detail?.image ? <Image source={detail.image} style={s.hero} contentFit="cover" transition={150} /> : null}
      <View style={{ flexDirection: 'row' }}>
        <Pill>{event.type}</Pill>
        {!upcoming && <Pill>Past event</Pill>}
      </View>
      <View style={{ marginTop: 10 }}>
        <H1 before={event.title} size={23} />
      </View>

      <View style={s.kv}>
        <Row icon="📅" text={`${p.dow}, ${p.mon} ${p.d}, ${p.y}`} />
        <Row icon="🕔" text={`${fmtTime(event.time)}${event.endTime ? ` – ${fmtTime(event.endTime)}` : ''} (Arizona time)`} />
        <Row icon="📍" text={place} onPress={online ? undefined : () => directions(place)} />
      </View>

      {upcoming ? (
        <View style={{ gap: 8 }}>
          <Button title="Register" block onPress={() => openInApp(detail?.registerUrl ?? pageUrl)} />
          <Button title="Add to calendar" kind="ghost" block onPress={() => addToCalendar(event)} />
          {!online && <Button title="Directions" kind="ghost" block onPress={() => directions(place)} />}
        </View>
      ) : (
        <Button title="View on website" kind="ghost" block onPress={() => openInApp(pageUrl)} />
      )}

      {paragraphs.length > 0 && (
        <View style={{ marginTop: 18 }}>
          {paragraphs.map((t, i) => <Text key={i} style={s.body}>{t}</Text>)}
        </View>
      )}
      {!detail && !failed && <ActivityIndicator color={colors.navy} style={{ marginTop: 18 }} />}
    </Screen>
  );
}

function Row({ icon, text, onPress }: { icon: string; text: string; onPress?: () => void }) {
  const label = <Text style={[s.kvText, onPress && s.kvLink]}>{text}</Text>;
  return (
    <View style={s.kvRow}>
      <Text style={s.kvIcon}>{icon}</Text>
      {onPress ? <Pressable onPress={onPress} style={{ flex: 1 }} accessibilityRole="button" accessibilityHint="Get directions">{label}</Pressable> : label}
    </View>
  );
}

const s = StyleSheet.create({
  hero: { marginHorizontal: -space.gutter, marginBottom: 14, aspectRatio: 3 / 2, backgroundColor: colors.white },
  kv: { gap: 10, marginVertical: 16 },
  kvRow: { flexDirection: 'row', gap: 10 },
  kvIcon: { width: 22, textAlign: 'center', fontSize: 14 },
  kvText: { flex: 1, fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.ink },
  kvLink: { textDecorationLine: 'underline', textDecorationColor: colors.cyan },
  body: { fontFamily: fonts.body, fontSize: 15, lineHeight: 23, color: colors.ink, marginBottom: 10 },
});
