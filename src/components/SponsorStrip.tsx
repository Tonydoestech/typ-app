// A slow, endless strip of all sponsor logos (like the website's sponsor ticker).
import { Image } from 'expo-image';
import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, View } from 'react-native';

import { SPONSORS } from '@/content/static';
import { colors, space } from '@/theme';

const LOGO_H = 44;
const GAP = 36;
const SPEED = 30; // pixels per second


export function SponsorStrip() {
  const [trackW, setTrackW] = useState(0);
  const x = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!trackW) return;
    x.setValue(0);
    const loop = Animated.loop(
      Animated.timing(x, { toValue: -trackW, duration: (trackW / SPEED) * 1000, easing: Easing.linear, useNativeDriver: Platform.OS !== 'web' }),
    );
    loop.start();
    return () => loop.stop();
  }, [trackW, x]);

  const row = (copy: number) => (
    <View
      style={s.row}
      onLayout={copy === 0 ? (e) => setTrackW(e.nativeEvent.layout.width) : undefined}
      accessibilityElementsHidden={copy === 1}
      importantForAccessibility={copy === 1 ? 'no-hide-descendants' : 'auto'}
    >
      {SPONSORS.map((sp) => (
        <Image key={sp.name + copy} source={sp.logo} style={{ height: LOGO_H, width: Math.min(150, sp.ratio * LOGO_H), marginRight: GAP }} contentFit="contain" accessibilityLabel={sp.name} />
      ))}
    </View>
  );

  return (
    <View style={s.strip} accessibilityLabel="Our sponsors">
      <Animated.View style={[s.track, { transform: [{ translateX: x }] }]}>
        {row(0)}
        {row(1)}
      </Animated.View>
    </View>
  );
}

const s = StyleSheet.create({
  strip: { overflow: 'hidden', backgroundColor: colors.white, marginTop: 8, marginHorizontal: -space.gutter, borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.line },
  track: { flexDirection: 'row', paddingVertical: 14, paddingLeft: space.gutter },
  row: { flexDirection: 'row', alignItems: 'center' },
});
