import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type TabName = 'home' | 'events' | 'news' | 'more' | 'member';

export function TabIcon({ name, color }: { name: TabName; color: string }) {
  const p = { fill: 'none', stroke: color, strokeWidth: 2 } as const;
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24">
      {name === 'home' && <Path {...p} d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />}
      {name === 'events' && (
        <>
          <Rect {...p} x={3} y={5} width={18} height={16} rx={2} />
          <Path {...p} d="M16 3v4M8 3v4M3 10h18" />
        </>
      )}
      {name === 'news' && (
        <>
          <Path {...p} d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2" />
          <Path {...p} d="M8 9h5M8 13h5" />
        </>
      )}
      {name === 'more' && <Path {...p} d="M4 6h16M4 12h16M4 18h16" />}
      {name === 'member' && (
        <>
          <Circle {...p} cx={12} cy={8} r={4} />
          <Path {...p} d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
        </>
      )}
    </Svg>
  );
}
