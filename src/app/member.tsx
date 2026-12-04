import { StyleSheet, Text, View } from 'react-native';

import { openInApp } from '@/components/actions';
import { Button, Card, Gap, H1, H2, Muted, Screen } from '@/components/ui';
import { LINKS } from '@/content/static';
import { colors, fonts } from '@/theme';

// Membership lives on Join It. The app opens it in an in-app browser; no TYP login needed to browse.
export default function Member() {
  return (
    <Screen>
      <H1 hl="Member" after=" Center" />
      <Muted style={{ marginTop: 8, marginBottom: 16 }}>Membership is managed through Join It. Sign in there to renew, update your details or see your membership.</Muted>
      <Button title="Sign in to manage membership" kind="dark" block onPress={() => openInApp(LINKS.joinItMembers)} />
      <Gap />
      <Button title="I want to be a TYP member" block onPress={() => openInApp(LINKS.joinIt)} />

      <H2>Membership</H2>
      <Card>
        <View style={s.priceRow}>
          <Text style={s.price}>$199</Text>
          <Muted>per year, or $19 a month</Muted>
        </View>
        <View style={{ marginTop: 12, gap: 10 }}>
          {[
            ['Connect', 'monthly TYP mixers'],
            ['Learn', "CEO Roundtables with Tucson's top CEOs"],
            ['Grow', 'committees, the Board, and mentorship'],
          ].map(([k, v]) => (
            <Text key={k} style={s.perk}>
              <Text style={{ fontFamily: fonts.bold }}>{k}</Text>
              <Text style={{ color: colors.muted }}> · {v}</Text>
            </Text>
          ))}
        </View>
      </Card>
    </Screen>
  );
}

const s = StyleSheet.create({
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  price: { fontFamily: fonts.head, fontSize: 26, color: colors.ink },
  perk: { fontFamily: fonts.body, fontSize: 14.5, color: colors.ink },
});
