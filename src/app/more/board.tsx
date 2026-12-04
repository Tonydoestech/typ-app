import { StyleSheet, Text, View } from 'react-native';

import { BackButton, H1, Muted, Screen, styles as ui } from '@/components/ui';
import { BOARD } from '@/content/static';
import { colors, fonts } from '@/theme';

export default function Board() {
  return (
    <Screen>
      <BackButton label="More" />
      <H1 before="Board of " hl="Directors" />
      <Muted style={{ marginTop: 8, marginBottom: 12 }}>Volunteers who guide TYP's vision and programs.</Muted>
      {BOARD.map(([name, role, org]) => (
        <View key={name} style={s.person}>
          <View style={s.av}>
            <Text style={s.avText}>{name.split(' ').slice(0, 2).map((w) => w[0]).join('')}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.name}>{name}</Text>
            <Text style={[ui.meta, { marginTop: 1 }]}>{role} · {org}</Text>
          </View>
        </View>
      ))}
    </Screen>
  );
}

const s = StyleSheet.create({
  person: { flexDirection: 'row', gap: 12, alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.line },
  av: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.cyanSoft, borderWidth: 1.5, borderColor: colors.navy, alignItems: 'center', justifyContent: 'center' },
  avText: { fontFamily: fonts.bold, fontSize: 13, color: colors.ink },
  name: { fontFamily: fonts.semibold, fontSize: 14.5, color: colors.ink },
});
