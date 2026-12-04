// Full-width photo for event and article pages. Shows the whole image, never cropped:
// the height follows the image's own shape, so flyers with text stay readable.
import { Image } from 'expo-image';
import { useState } from 'react';
import { useWindowDimensions } from 'react-native';

import type { Img } from '@/content/types';
import { colors, space } from '@/theme';

export function HeroImage({ source }: { source: Img }) {
  const { width } = useWindowDimensions();
  const [ratio, setRatio] = useState(3 / 2); // until the image tells us its real size
  return (
    <Image
      source={source}
      style={{ width, aspectRatio: ratio, marginLeft: -space.gutter, marginBottom: 14, backgroundColor: colors.white }}
      contentFit="contain"
      transition={150}
      onLoad={(e) => {
        const { width: w, height: h } = e.source;
        if (w > 0 && h > 0) setRatio(Math.max(0.6, w / h)); // very tall flyers are capped so the page stays short
      }}
      accessibilityIgnoresInvertColors
    />
  );
}
