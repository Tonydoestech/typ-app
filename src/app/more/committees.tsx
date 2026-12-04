import { Text, View } from 'react-native';

import { openInApp } from '@/components/actions';
import { BackButton, Button, Card, H1, Muted, Screen, styles as ui } from '@/components/ui';
import { COMMITTEES, LINKS } from '@/content/static';
import { colors, fonts } from '@/theme';

export default function Committees() {
  return (
    <Screen>
      <BackButton label="More" />
      <H1 hl="Committees" />
      <Muted style={{ marginTop: 8, marginBottom: 12 }}>Member-led, with Board and staff support. Join any committee at any time.</Muted>
      <View style={{ gap: 8 }}>
        {COMMITTEES.map(([name, text]) => (
          <Card key={name}>
            <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.ink }}>{name}</Text>
            {text ? <Text style={ui.meta}>{text}</Text> : null}
          </Card>
        ))}
      </View>
      <Button title="Join a committee" block style={{ marginTop: 14 }} onPress={() => openInApp(LINKS.committees)} />
    </Screen>
  );
}
