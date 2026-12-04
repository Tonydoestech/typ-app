import { Text, View } from 'react-native';

import { openInApp } from '@/components/actions';
import { BackButton, Button, Card, H1, H2, Screen, styles as ui } from '@/components/ui';
import { LINKS, SPONSOR_TIERS } from '@/content/static';
import { colors, fonts } from '@/theme';

export default function Sponsor() {
  return (
    <Screen>
      <BackButton label="More" />
      <H1 before="Your company's top talent is " hl="here" after="." />
      <H2>Ways to invest</H2>
      <View style={{ gap: 8 }}>
        {SPONSOR_TIERS.map(([name, price, text]) => (
          <Card key={name}>
            <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.ink }}>
              {name} <Text style={{ fontFamily: fonts.body, color: colors.muted }}>· {price}</Text>
            </Text>
            <Text style={ui.meta}>{text}</Text>
          </Card>
        ))}
      </View>
      <Button title="I want to sponsor TYP" block style={{ marginTop: 14 }} onPress={() => openInApp(LINKS.becomeSponsor)} />
    </Screen>
  );
}
