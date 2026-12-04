import { ArchivoBlack_400Regular } from '@expo-google-fonts/archivo-black';
import {
  InstrumentSans_400Regular,
  InstrumentSans_500Medium,
  InstrumentSans_600SemiBold,
  InstrumentSans_700Bold,
} from '@expo-google-fonts/instrument-sans';
import { useFonts } from 'expo-font';
import { Tabs } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ActionsProvider } from '@/components/actions';
import { Splash } from '@/components/Splash';
import { TabIcon, TabName } from '@/components/TabIcon';
import { ContentProvider, useContent } from '@/content/store';
import { colors, fonts } from '@/theme';

// Keep the native launch screen up until fonts are ready; then our animated splash takes over.
SplashScreen.preventAutoHideAsync().catch(() => {});

const MIN_SPLASH_MS = 1200; // long enough to read, short enough not to annoy
const MAX_SPLASH_MS = 4000; // never wait longer than this for the network

function AppTabs() {
  const { hydrated, firstRefreshDone, content } = useContent();
  const [shownAt] = useState(Date.now());
  const [now, setNow] = useState(Date.now());
  const [splashGone, setSplashGone] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(t);
  }, []);

  const elapsed = now - shownAt;
  const haveSaved = content.fetchedAt > 0;
  // Wait for fresh content on a first launch; with saved content, just a short branded moment.
  const done = hydrated && elapsed >= MIN_SPLASH_MS && (firstRefreshDone || haveSaved || elapsed >= MAX_SPLASH_MS);
  const hide = useCallback(() => setSplashGone(true), []);

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: colors.cream },
          tabBarActiveTintColor: colors.navy,
          tabBarInactiveTintColor: colors.muted,
          tabBarStyle: styles.bar,
          tabBarLabelStyle: styles.label,
          tabBarAllowFontScaling: false,
        }}
      >
        {(
          [
            ['(home)', 'Home', 'home'],
            ['events', 'Events', 'events'],
            ['news', 'News', 'news'],
            ['more', 'More', 'more'],
            ['member', 'Member', 'member'],
          ] as [string, string, TabName][]
        ).map(([route, title, icon]) => (
          <Tabs.Screen
            key={route}
            name={route}
            options={{
              title,
              tabBarIcon: ({ color, focused }) => (
                <View style={styles.iconWrap}>
                  <View style={[styles.indicator, focused && { backgroundColor: colors.cyan }]} />
                  <TabIcon name={icon} color={String(color)} />
                </View>
              ),
            }}
          />
        ))}
      </Tabs>
      {!splashGone && <Splash done={done} onHidden={hide} />}
    </View>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    ArchivoBlack_400Regular,
    InstrumentSans_400Regular,
    InstrumentSans_500Medium,
    InstrumentSans_600SemiBold,
    InstrumentSans_700Bold,
  });
  const ready = loaded || !!error;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => {});
  }, [ready]);

  if (!ready) return null;

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <ContentProvider>
        <ActionsProvider>
          <AppTabs />
        </ActionsProvider>
      </ContentProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: colors.card, borderTopWidth: 2, borderTopColor: colors.navy },
  label: { fontFamily: fonts.semibold, fontSize: 10.5, lineHeight: 14 },
  iconWrap: { alignItems: 'center' },
  indicator: { position: 'absolute', top: -8, width: 36, height: 3, backgroundColor: 'transparent' },
});
