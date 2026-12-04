import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { openInApp } from '@/components/actions';
import { BackButton, Button, Gap, H1, Muted, Screen } from '@/components/ui';
import { parseLongDate } from '@/content/parse';
import { SITE } from '@/content/static';
import { useArticle, useContent } from '@/content/store';
import { fmtNewsDate } from '@/lib/dates';
import { colors, fonts, space } from '@/theme';

export default function ArticleScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { content } = useContent();
  const item = content.news.find((n) => n.slug === slug);
  const { data, failed } = useArticle(slug);
  const url = `${SITE}/article/${slug}`;

  // Skip lines that repeat the title or are just the date.
  const paragraphs = (data?.paragraphs ?? []).filter((t) => t !== item?.title && !(t.length < 25 && parseLongDate(t)));
  const image = data?.image ?? item?.image;

  return (
    <Screen>
      <BackButton />
      {image ? <Image source={image} style={s.hero} contentFit="cover" contentPosition="center" transition={150} /> : null}
      {item && <Text style={s.cat}>{item.category}</Text>}
      <View style={{ marginVertical: 8 }}>
        <H1 before={item?.title ?? 'Article'} size={22} />
      </View>
      {item && <Text style={s.date}>{fmtNewsDate(item.date)}</Text>}

      <View style={{ marginTop: 6 }}>
        {paragraphs.length > 0
          ? paragraphs.map((t, i) => <Text key={i} style={s.body}>{t}</Text>)
          : item?.excerpt ? <Text style={s.body}>{item.excerpt}</Text> : null}
      </View>
      {!data && !failed && <ActivityIndicator color={colors.navy} style={{ marginVertical: 12 }} />}
      {failed && !data && <Muted style={{ fontSize: 12, marginBottom: 8 }}>Couldn't load the full article. Check your connection, or open it on the website.</Muted>}

      <Gap h={6} />
      <Button title={paragraphs.length ? 'Open on the website' : 'Read full article'} kind={paragraphs.length ? 'ghost' : 'primary'} block onPress={() => openInApp(url)} />
    </Screen>
  );
}

const s = StyleSheet.create({
  hero: { marginHorizontal: -space.gutter, marginBottom: 14, aspectRatio: 3 / 2, backgroundColor: colors.white },
  cat: { alignSelf: 'flex-start', fontFamily: fonts.bold, fontSize: 10.5, letterSpacing: 0.6, textTransform: 'uppercase', backgroundColor: colors.cyanSoft, color: colors.ink, paddingVertical: 2, paddingHorizontal: 6, overflow: 'hidden' },
  date: { fontFamily: fonts.body, fontSize: 12.5, color: colors.ink, opacity: 0.7 },
  body: { fontFamily: fonts.body, fontSize: 15.5, lineHeight: 25, color: colors.ink, marginVertical: 6 },
});
