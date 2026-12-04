// Shared actions: in-app browser, slide-up choice sheets for calendar and directions.
import * as Calendar from 'expo-calendar/legacy';
import * as WebBrowser from 'expo-web-browser';
import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import { Linking, Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SITE } from '@/content/static';
import type { TypEvent } from '@/content/types';
import { eventEnd, eventStart } from '@/lib/dates';
import { colors, fonts } from '@/theme';
import { Button } from './ui';

/** Opens a web page inside the app (Safari view on iPhone, Chrome tab on Android). */
export async function openInApp(url: string) {
  if (/^(mailto|tel):/i.test(url)) return Linking.openURL(url);
  try {
    await WebBrowser.openBrowserAsync(url, {
      controlsColor: colors.navy,
      toolbarColor: colors.cream,
      dismissButtonStyle: 'done',
      presentationStyle: WebBrowser.WebBrowserPresentationStyle.PAGE_SHEET,
    });
  } catch {
    Linking.openURL(url);
  }
}

type Option = { label: string; sub: string; badge: string; badgeBg: string; badgeFg: string; onPress: () => void };
type SheetSpec = { title: string; options: Option[] };

type Actions = {
  addToCalendar: (e: TypEvent) => void;
  /** Add a simple all-day-ish reminder (e.g. "Mentorship applications open"). */
  addReminder: (title: string, date: string, url: string) => void;
  directions: (place: string) => void;
};
const ActionsContext = createContext<Actions | null>(null);

type CalItem = { title: string; start: Date; end: Date; location?: string; url: string };

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

async function phoneCalendar(c: CalItem) {
  try {
    // Shows the system "New Event" screen, already filled in. No calendar permission needed on iPhone.
    await Calendar.createEventInCalendarAsync({
      title: c.title,
      startDate: c.start,
      endDate: c.end,
      location: c.location,
      notes: `Details and registration: ${c.url}`,
      url: c.url,
      timeZone: 'America/Phoenix',
    });
  } catch {
    googleCalendar(c);
  }
}

function googleCalendar(c: CalItem) {
  const u = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
    + `&text=${encodeURIComponent(c.title)}&dates=${stamp(c.start)}/${stamp(c.end)}`
    + `&location=${encodeURIComponent(c.location ?? '')}&details=${encodeURIComponent('Details and registration: ' + c.url)}&ctz=America/Phoenix`;
  Linking.openURL(u);
}

function outlookCalendar(c: CalItem) {
  const u = 'https://outlook.live.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent'
    + `&subject=${encodeURIComponent(c.title)}&startdt=${c.start.toISOString()}&enddt=${c.end.toISOString()}`
    + `&location=${encodeURIComponent(c.location ?? '')}&body=${encodeURIComponent('Details and registration: ' + c.url)}`;
  Linking.openURL(u);
}

function mapsUrl(kind: 'apple' | 'google' | 'waze', place: string) {
  const q = encodeURIComponent(/tucson|az\b/i.test(place) ? place : place.replace(/\s*\(.*\)/, '') + ', Tucson, AZ');
  if (kind === 'apple') return `https://maps.apple.com/?daddr=${q}`;
  if (kind === 'google') return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  return `https://waze.com/ul?q=${q}&navigate=yes`;
}

export function ActionsProvider({ children }: { children: ReactNode }) {
  const [sheet, setSheet] = useState<SheetSpec | null>(null);
  const insets = useSafeAreaInsets();
  const close = useCallback(() => setSheet(null), []);

  const calendarSheet = useCallback((c: CalItem) => {
    const run = (fn: (c: CalItem) => void) => () => { setSheet(null); setTimeout(() => fn(c), 250); };
    setSheet({
      title: 'Add to calendar',
      options: [
        { label: Platform.OS === 'ios' ? 'Apple Calendar' : 'Phone calendar', sub: Platform.OS === 'ios' ? 'iPhone, iPad, Mac' : 'The calendar on this phone', badge: '31', badgeBg: colors.white, badgeFg: '#E5332A', onPress: run(phoneCalendar) },
        { label: 'Google Calendar', sub: 'Android, Gmail', badge: 'G', badgeBg: '#1A73E8', badgeFg: colors.white, onPress: run(googleCalendar) },
        { label: 'Outlook', sub: 'Outlook.com, Microsoft 365', badge: 'O', badgeBg: '#0F6CBD', badgeFg: colors.white, onPress: run(outlookCalendar) },
      ],
    });
  }, []);

  const actions = useMemo<Actions>(() => ({
    addToCalendar: (e) => {
      calendarSheet({
        title: e.title,
        start: eventStart(e),
        end: eventEnd(e),
        location: [e.venue, e.address].filter(Boolean).join(', '),
        url: `${SITE}/event/${e.slug}`,
      });
    },
    addReminder: (title, date, url) => {
      const [y, m, d] = date.split('-').map(Number);
      const start = new Date(Date.UTC(y, m - 1, d, 9 + 7)); // 9am Arizona
      calendarSheet({ title, start, end: new Date(start.getTime() + 3600e3), url });
    },
    directions: (place) => {
      const go = (k: 'apple' | 'google' | 'waze') => () => { setSheet(null); Linking.openURL(mapsUrl(k, place)); };
      setSheet({
        title: 'Get directions',
        options: [
          { label: 'Apple Maps', sub: 'iPhone, iPad, Mac', badge: '▲', badgeBg: colors.white, badgeFg: '#34A853', onPress: go('apple') },
          { label: 'Google Maps', sub: 'Android, any phone', badge: '●', badgeBg: colors.white, badgeFg: '#EA4335', onPress: go('google') },
          { label: 'Waze', sub: 'Turn-by-turn driving', badge: 'W', badgeBg: '#33CCFF', badgeFg: colors.white, onPress: go('waze') },
        ],
      });
    },
  }), [calendarSheet]);

  return (
    <ActionsContext.Provider value={actions}>
      {children}
      <Modal visible={!!sheet} transparent animationType="slide" onRequestClose={close}>
        <Pressable style={s.backdrop} onPress={close} accessibilityLabel="Close">
          <Pressable style={[s.panel, { paddingBottom: 18 + insets.bottom }]} onPress={() => {}}>
            <View style={s.grab} />
            <Text style={s.title}>{sheet?.title}</Text>
            {sheet?.options.map((o) => (
              <Pressable key={o.label} onPress={o.onPress} style={({ pressed }) => [s.opt, pressed && { opacity: 0.7 }]} accessibilityRole="button">
                <View style={[s.badge, { backgroundColor: o.badgeBg }]}>
                  <Text style={[s.badgeText, { color: o.badgeFg }]}>{o.badge}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.optLabel}>{o.label}</Text>
                  <Text style={s.optSub}>{o.sub}</Text>
                </View>
              </Pressable>
            ))}
            <Button title="Cancel" kind="ghost" block onPress={close} />
          </Pressable>
        </Pressable>
      </Modal>
    </ActionsContext.Provider>
  );
}

export function useActions() {
  const ctx = useContext(ActionsContext);
  if (!ctx) throw new Error('useActions must be inside ActionsProvider');
  return ctx;
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(11,5,34,0.4)', justifyContent: 'flex-end' },
  panel: { backgroundColor: colors.cream, padding: 18, borderTopWidth: 2, borderTopColor: colors.navy, gap: 8 },
  grab: { width: 40, height: 4, backgroundColor: colors.line, alignSelf: 'center', marginTop: -6, marginBottom: 6 },
  title: { fontFamily: fonts.head, fontSize: 17, color: colors.ink, marginBottom: 4 },
  opt: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderWidth: 1.5, borderColor: colors.navy, paddingVertical: 10, paddingHorizontal: 12 },
  badge: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.line },
  badgeText: { fontFamily: fonts.bold, fontSize: 15 },
  optLabel: { fontFamily: fonts.semibold, fontSize: 15, color: colors.ink },
  optSub: { fontFamily: fonts.body, fontSize: 12, color: colors.muted },
});
