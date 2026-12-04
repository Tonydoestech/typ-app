import { StyleSheet, Text, View } from 'react-native';

import { openInApp, useActions } from '@/components/actions';
import { BackButton, Button, Card, H1, Pill, Screen, styles as ui } from '@/components/ui';
import { LINKS, MENTORSHIP } from '@/content/static';
import { colors, fonts } from '@/theme';

export default function Mentorship() {
  const { addReminder } = useActions();
  return (
    <Screen>
      <BackButton label="More" />
      <H1 hl="Mentorship" />
      {MENTORSHIP.programs.map((p) => (
        <Card key={p.name} style={{ marginTop: 12 }}>
          <Pill>{p.pill}</Pill>
          <Text style={s.name}>{p.name}</Text>
          <Text style={ui.meta}>{p.text}</Text>
          <View style={s.facts}>
            {p.facts.map(([k, v]) => (
              <Text key={k} style={s.fact}><Text style={s.factKey}>{k}  </Text>{v}</Text>
            ))}
          </View>
          {p.remind && (
            <Button
              title="Remind me when it opens"
              kind="ghost"
              block
              style={{ marginTop: 10 }}
              onPress={() => addReminder('TYP Mentorship applications open', MENTORSHIP.opensOn, LINKS.mentorship)}
            />
          )}
        </Card>
      ))}
      <Button title="Full details on the website" kind="ghost" block style={{ marginTop: 12 }} onPress={() => openInApp(LINKS.mentorship)} />
    </Screen>
  );
}

const s = StyleSheet.create({
  name: { fontFamily: fonts.bold, fontSize: 16, color: colors.ink, marginTop: 8, marginBottom: 4 },
  facts: { gap: 6, marginTop: 10 },
  fact: { fontFamily: fonts.body, fontSize: 13.5, color: colors.ink },
  factKey: { fontFamily: fonts.semibold, color: colors.muted },
});
