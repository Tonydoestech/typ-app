import { View } from 'react-native';

import { openInApp, useActions } from '@/components/actions';
import { BackButton, Button, H1, H2, MenuRow, Screen } from '@/components/ui';
import { LINKS, OFFICE_ADDRESS } from '@/content/static';

export default function Contact() {
  const { directions } = useActions();
  return (
    <Screen>
      <BackButton label="More" />
      <H1 hl="Contact" after=" us" />
      <View style={{ marginTop: 10 }}>
        <MenuRow label={LINKS.email} onPress={() => openInApp(`mailto:${LINKS.email}`)} />
        <MenuRow label="319 W. Simpson St. #112, Tucson" onPress={() => directions(OFFICE_ADDRESS)} />
        <MenuRow label="Send a message" onPress={() => openInApp(LINKS.contact)} />
      </View>
      <H2>Monthly newsletter</H2>
      <Button title="Sign up for the newsletter" block onPress={() => openInApp(LINKS.newsletter)} />
    </Screen>
  );
}
