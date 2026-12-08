import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

/**
 * Crisp vector redraws of the Figma icons (the original raster crops were soft-edged).
 * Every icon takes `size` (rendered height in pt) and keeps its own aspect ratio.
 */
type P = { size?: number; color?: string; bg?: string };

const INK = '#111111';
const ORANGE = '#F05828';
const GREY = '#51565A';
const PAGE = '#F6F7F6';

const COIN_LINE = '#6E5307';
const COIN_GOLD = '#FBC000';

/**
 * Two gold coins with sparkles — "Rewards" tab (traced from the Figma tab icon).
 * A flat coin with a ticked white rim in front, a second coin standing tilted behind it.
 * viewBox is the 30x28pt Figma icon box, so `size` = rendered height.
 * `tone="nav"` drops the dark outline for the softer all-gold bottom-nav variant.
 */
export function CoinsIcon({ size = 28, tone = 'tab' }: P & { tone?: 'tab' | 'nav' }) {
  const line = tone === 'nav' ? '#E9B200' : COIN_LINE;
  return (
    <Svg width={size * (30 / 28)} height={size} viewBox="0 0 30 28">
      {/* sparkles */}
      <Path d="M3.1 5Q3.6 7.38 5.9 7.9Q3.6 8.42 3.1 10.8Q2.6 8.42 0.3 7.9Q2.6 7.38 3.1 5Z" fill={COIN_GOLD} stroke={line} strokeWidth={0.45} strokeLinejoin="round" />
      <Path d="M27.4 1.5Q27.8 3.47 29.65 3.9Q27.8 4.33 27.4 6.3Q26.99 4.33 25.15 3.9Q26.99 3.47 27.4 1.5Z" fill={COIN_GOLD} stroke={line} strokeWidth={0.45} strokeLinejoin="round" />
      {/* tilted coin standing behind: rim band (white, ticked) + face (white ring, gold centre) */}
      <G transform="rotate(47.4 21.1 9.5)">
        <Path d="M10.1 9.5V13.9A11 4.5 0 0 0 32.1 13.9V9.5Z" fill="#FFFFFF" stroke={line} strokeWidth={0.85} strokeLinejoin="round" />
        <Path
          d="M31.44 15.04V13.04M30.11 16.08V14.08M28.17 16.95V14.95M25.75 17.58V15.58M23.01 17.93V15.93M20.14 17.98V15.98M17.34 17.73V15.73M14.79 17.19V15.19M12.67 16.39V14.39M11.13 15.4V13.4"
          stroke={line} strokeWidth={0.7} strokeLinecap="round"
        />
        <Ellipse cx={21.1} cy={9.5} rx={11} ry={4.5} fill="#FFFFFF" stroke={line} strokeWidth={0.85} />
        <Ellipse cx={21} cy={8.95} rx={9.5} ry={3.35} fill={COIN_GOLD} stroke={line} strokeWidth={0.6} />
      </G>
      {/* flat coin in front */}
      <Path d="M0.7 18.2V22.9A11.15 4.6 0 0 0 23 22.9V18.2Z" fill="#FFFFFF" stroke={line} strokeWidth={0.85} strokeLinejoin="round" />
      <Path d="M3.3 25.45V23.25M6.1 26.44V24.24M9 26.95V24.75M11.9 27.1V24.9M14.8 26.94V24.74M17.7 26.42V24.22M20.5 25.4V23.2" stroke={line} strokeWidth={0.7} strokeLinecap="round" />
      <Ellipse cx={11.85} cy={18.2} rx={11.15} ry={4.6} fill="#FFFFFF" stroke={line} strokeWidth={0.85} />
      <Ellipse cx={11.7} cy={18.5} rx={8.3} ry={2.85} fill={COIN_GOLD} stroke={line} strokeWidth={0.6} />
    </Svg>
  );
}

/** Orange map pin over two ground rings — "Nearby" tab. viewBox = Figma bbox (21.8 x 31.6pt). */
export function MapPinIcon({ size = 31.6 }: P) {
  return (
    <Svg width={size * (21.8 / 31.6)} height={size} viewBox="1.2 0.4 21.8 31.6">
      <Ellipse cx={12.15} cy={27.5} rx={9.95} ry={3.4} fill="none" stroke={INK} strokeWidth={1.05} />
      <Ellipse cx={12.15} cy={27.2} rx={5.6} ry={1.75} fill="none" stroke={INK} strokeWidth={1.05} />
      <Path
        d="M12.25 26.9C11.6 24.4 3.5 17.2 3.5 10.25A8.75 8.75 0 0 1 21 10.25C21 17.2 12.9 24.4 12.25 26.9Z"
        fill={ORANGE} stroke={INK} strokeWidth={1.05} strokeLinejoin="round"
      />
      <Circle cx={12.25} cy={9.75} r={3.05} fill="#FFFFFF" stroke={INK} strokeWidth={1.05} />
    </Svg>
  );
}

/** Orange heart with a dark outline — "Favorites" tab. viewBox = Figma bbox (26.4 x 23.6pt). */
export function HeartIcon({ size = 23.6 }: P) {
  return (
    <Svg width={size * (26.4 / 23.6)} height={size} viewBox="1.8 0.9 26.4 23.6">
      <Path
        d="M15 23.3L4.6 13.2C1.6 10.3 2.3 5.3 5.6 3C8.6 0.9 12.6 1.9 14.4 4.6L15 5.4L15.6 4.6C17.4 1.9 21.4 0.9 24.4 3C27.7 5.3 28.4 10.3 25.4 13.2Z"
        fill={ORANGE} stroke={INK} strokeWidth={1.3} strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Pink→peach→yellow gradient wallet with a yellow back flap — search bar. viewBox = Figma bbox (24.4 x 22pt). */
export function WalletGradientIcon({ size = 22 }: P) {
  return (
    <Svg width={size * (24.4 / 22)} height={size} viewBox="2 2 24.4 22">
      <Defs>
        <LinearGradient id="wg" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#E39DD9" />
          <Stop offset="0.2" stopColor="#FCA0D3" />
          <Stop offset="0.33" stopColor="#FEA6AC" />
          <Stop offset="0.5" stopColor="#FEAE7B" />
          <Stop offset="0.66" stopColor="#FEB64B" />
          <Stop offset="0.84" stopColor="#FFBF12" />
          <Stop offset="1" stopColor="#FFC10E" />
        </LinearGradient>
      </Defs>
      <Rect x={3.2} y={2.3} width={17.6} height={10} rx={4} fill="#FFC10E" />
      <Rect x={2.2} y={6.8} width={24} height={17} rx={3.8} fill="url(#wg)" />
      <Circle cx={22.3} cy={15.3} r={1.4} fill="#FFFFFF" />
    </Svg>
  );
}

/** Solid grey house — bottom nav "home". */
export function HomeIcon({ size = 24, color = GREY, bg = PAGE }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M4 10.4 12 3.6l8 6.8v8.4a2.2 2.2 0 0 1-2.2 2.2H6.2A2.2 2.2 0 0 1 4 18.8z" fill={color} stroke={color} strokeWidth={1.6} strokeLinejoin="round" />
      <Rect x={11.1} y={14.2} width={1.8} height={4.4} rx={0.9} fill={bg} />
    </Svg>
  );
}

/** Solid grey wallet — bottom nav "wallet". */
export function WalletIcon({ size = 24, color = GREY, bg = PAGE }: P) {
  return (
    <Svg width={size * (25 / 24)} height={size} viewBox="0 0 25 24">
      <Path d="M5 8.6 16.2 4.3a1 1 0 0 1 1.35.94V8.4" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Rect x={2.6} y={7.6} width={18.6} height={13.6} rx={3.4} fill={color} />
      <Rect x={15.6} y={11.9} width={7.6} height={5} rx={2.5} fill={color} stroke={bg} strokeWidth={1.1} />
      <Circle cx={19.4} cy={14.4} r={1} fill={bg} />
      <Rect x={6.6} y={11.2} width={6.6} height={1.7} rx={0.85} fill={bg} />
    </Svg>
  );
}

/** Hot-air balloon with birds — bottom nav "travel". */
export function BalloonIcon({ size = 26, color = GREY, bg = PAGE }: P) {
  return (
    <Svg width={size} height={size} viewBox="0 0 26 26">
      <Path d="M2.6 5.2 3.8 6l1.2-.8M20.6 2.8l1 .7 1-.7M3.4 17.6l1 .7 1-.7" stroke={color} strokeWidth={0.9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M13 2.2c-4.5 0-7.6 3.3-7.6 7.5 0 3.4 2.5 6.2 4.7 8h5.8c2.2-1.8 4.7-4.6 4.7-8 0-4.2-3.1-7.5-7.6-7.5z" fill={color} />
      <Path d="M13 2.4c-1.8 1.6-2.7 4.3-2.7 7.3 0 3.2.9 6.1 2.7 8m0-15.3c1.8 1.6 2.7 4.3 2.7 7.3 0 3.2-.9 6.1-2.7 8" stroke={bg} strokeWidth={1} fill="none" />
      <Path d="M10.4 17.7l.9 2.6M15.6 17.7l-.9 2.6" stroke={color} strokeWidth={1} strokeLinecap="round" />
      <Rect x={10.8} y={20.2} width={4.4} height={3.4} rx={0.7} fill={color} />
    </Svg>
  );
}

/** Red-orange push pin — "Find dining spots nearby" button. */
export function PushPinIcon({ size = 24 }: P) {
  return (
    <Svg width={size * (14 / 24)} height={size} viewBox="0 0 14 24">
      <Path d="M7 12.5v10" stroke="#D9D9D9" strokeWidth={1.8} strokeLinecap="round" />
      <Path d="M7.4 12.5v9.6" stroke="#A6A6A6" strokeWidth={0.6} strokeLinecap="round" />
      <Circle cx={7} cy={7} r={6.2} fill="#E3572D" />
      <Circle cx={5} cy={5} r={1.8} fill="#FFFFFF" opacity={0.25} />
    </Svg>
  );
}
