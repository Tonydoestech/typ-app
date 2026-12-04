// Branded loading screen: the typ mark and a moving bar while the latest content loads.
import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '@/theme';

const MESSAGES = ['Checking for new events…', 'Getting the latest news…', 'All set'];

export function Splash({ done, onHidden }: { done: boolean; onHidden: () => void }) {
  const [msg, setMsg] = useState(0);
  const bar = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(1)).current;
  const pop = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.timing(pop, { toValue: 1, duration: 500, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
    const loop = Animated.loop(Animated.timing(bar, { toValue: 1, duration: 1000, easing: Easing.inOut(Easing.quad), useNativeDriver: true }));
    loop.start();
    const t = setInterval(() => setMsg((m) => Math.min(m + 1, MESSAGES.length - 2)), 700);
    return () => { loop.stop(); clearInterval(t); };
  }, [bar, pop]);

  useEffect(() => {
    if (!done) return;
    setMsg(MESSAGES.length - 1);
    Animated.timing(fade, { toValue: 0, duration: 350, delay: 250, useNativeDriver: true }).start(() => onHidden());
  }, [done, fade, onHidden]);

  return (
    <Animated.View style={[StyleSheet.absoluteFill, s.wrap, { opacity: fade }]} pointerEvents={done ? 'none' : 'auto'}>
      <Animated.View style={{ transform: [{ scale: pop }] }}>
        <Image source={require('../../assets/brand/typ-mark.png')} style={s.mark} accessibilityLabel="typ" />
      </Animated.View>
      <View style={s.bar}>
        <Animated.View style={[s.fill, { transform: [{ translateX: bar.interpolate({ inputRange: [0, 1], outputRange: [-48, 120] }) }] }]} />
      </View>
      <Text style={s.msg}>{MESSAGES[msg]}</Text>
    </Animated.View>
  );
}

const s = StyleSheet.create({
  wrap: { backgroundColor: colors.cream, alignItems: 'center', justifyContent: 'center', gap: 22, zIndex: 20 },
  mark: { width: 120, height: 120 },
  bar: { width: 120, height: 4, backgroundColor: colors.line, overflow: 'hidden' },
  fill: { width: 48, height: 4, backgroundColor: colors.cyan },
  msg: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, minHeight: 18 },
});
