import { router } from 'expo-router';
import { View } from 'react-native';

import { NewsCard } from '@/components/cards';
import { H1, Muted, Screen } from '@/components/ui';
import { useContent } from '@/content/store';

export default function News() {
  const { content } = useContent();
  return (
    <Screen>
      <H1 hl="News" after="room" />
      <Muted style={{ marginTop: 6, marginBottom: 14 }}>News and articles from TYP.</Muted>
      <View style={{ gap: 8 }}>
        {content.news.slice(0, 12).map((n) => (
          <NewsCard key={n.slug} item={n} onPress={() => router.push(`/news/${n.slug}`)} />
        ))}
      </View>
    </Screen>
  );
}
