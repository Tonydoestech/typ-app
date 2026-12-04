import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { openInApp } from '@/components/actions';
import { Button, H1, MenuRow, Muted, Screen } from '@/components/ui';
import { LINKS } from '@/content/static';

const ITEMS = [
  ['About TYP', '/more/about'],
  ['Board of Directors', '/more/board'],
  ['Committees', '/more/committees'],
  ['Mentorship', '/more/mentorship'],
  ['Sponsor TYP', '/more/sponsor'],
  ['Contact & newsletter', '/more/contact'],
] as const;

export default function More() {
  return (
    <Screen>
      <H1 hl="More" />
      <View style={{ marginTop: 10 }}>
        {ITEMS.map(([label, href]) => <MenuRow key={href} label={label} onPress={() => router.push(href)} />)}
      </View>
      <View style={s.social}>
        <Button title="Instagram" kind="ghost" onPress={() => openInApp(LINKS.instagram)} />
        <Button title="Facebook" kind="ghost" onPress={() => openInApp(LINKS.facebook)} />
        <Button title="LinkedIn" kind="ghost" onPress={() => openInApp(LINKS.linkedin)} />
      </View>
      <Muted style={s.note}>Unofficial concept by a TYP member</Muted>
    </Screen>
  );
}

const s = StyleSheet.create({
  social: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 18 },
  note: { fontSize: 11, textAlign: 'center', marginTop: 28 },
});
