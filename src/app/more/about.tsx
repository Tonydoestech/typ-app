import { StyleSheet, Text, View } from 'react-native';

import { BackButton, H1, H2, Muted, Screen } from '@/components/ui';
import { STORY, VALUES } from '@/content/static';
import { colors, fonts } from '@/theme';

export default function About() {
  return (
    <Screen>
      <BackButton label="More" />
      <H1 before="The voice of " hl="young professionals" after=" in Greater Tucson." />
      <Muted style={{ marginTop: 10 }}>Founded in 2007 during the Great Recession. Today nearly 400 members strong.</Muted>
      <H2>Our values</H2>
      <View style={s.chips}>
        {VALUES.map((v) => <Text key={v} style={s.chip}>{v}</Text>)}
      </View>
      <H2>Our story</H2>
      <View style={s.tl}>
        {STORY.map(([y, t]) => (
          <View key={y}>
            <Text style={s.year}>{y}</Text>
            <Text style={s.text}>{t}</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: { backgroundColor: colors.cyanSoft, borderWidth: 1, borderColor: colors.navy, paddingVertical: 6, paddingHorizontal: 10, fontFamily: fonts.semibold, fontSize: 13, color: colors.ink },
  tl: { borderLeftWidth: 3, borderLeftColor: colors.cyan, paddingLeft: 14, gap: 10 },
  year: { fontFamily: fonts.head, fontSize: 13, color: colors.ink },
  text: { fontFamily: fonts.body, fontSize: 14, lineHeight: 19, color: colors.ink },
});
