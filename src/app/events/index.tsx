import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { EventCard } from '@/components/cards';
import { H1, H2, Muted, Screen } from '@/components/ui';
import { SIGNATURE_EVENTS } from '@/content/static';
import { useContent } from '@/content/store';
import { colors, fonts } from '@/theme';

export default function Events() {
  const { upcoming, past } = useContent();
  const [which, setWhich] = useState<'up' | 'past'>('up');
  const list = which === 'up' ? upcoming : past.slice(0, 12);

  return (
    <Screen>
      <H1 hl="Events" />
      <View style={s.seg}>
        {(['up', 'past'] as const).map((k) => (
          <Pressable key={k} onPress={() => setWhich(k)} style={[s.segBtn, which === k && s.segOn]} accessibilityRole="tab" accessibilityState={{ selected: which === k }}>
            <Text style={[s.segText, which === k && { color: colors.white }]}>{k === 'up' ? 'Upcoming' : 'Past'}</Text>
          </Pressable>
        ))}
      </View>
      <View style={{ gap: 8 }}>
        {list.map((e) => (
          <EventCard key={e.slug} event={e} onPress={() => router.push(`/events/${e.slug}`)} />
        ))}
        {list.length === 0 && <Muted>{which === 'up' ? 'New events are posted soon. Check back!' : 'No past events to show.'}</Muted>}
      </View>

      <H2>Signature events</H2>
      <View style={s.sig}>
        {SIGNATURE_EVENTS.map((x) => (
          <View key={x.name} style={s.sigRow}>
            <Text style={s.sigName}>{x.name}</Text>
            <Muted style={{ fontSize: 13 }}>{x.text}</Muted>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  seg: { flexDirection: 'row', borderWidth: 2, borderColor: colors.navy, marginTop: 12, marginBottom: 14 },
  segBtn: { flex: 1, paddingVertical: 9, alignItems: 'center', backgroundColor: colors.card },
  segOn: { backgroundColor: colors.navy },
  segText: { fontFamily: fonts.semibold, fontSize: 13, color: colors.ink },
  sig: { borderTopWidth: 1, borderTopColor: colors.line },
  sigRow: { paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: colors.line, gap: 2 },
  sigName: { fontFamily: fonts.bold, fontSize: 15, color: colors.ink },
});
