import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, G } from 'react-native-svg';
import { router } from 'expo-router';
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  ZoomIn,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import type { MonthlyHack } from '@/api/types';
import { images } from '@/assets';
import { PressableScale } from '@/components/common/PressableScale';
import { SectionHeader } from '@/components/common/SectionHeader';
import { colors, fonts, layout, radius, shadow } from '@/theme/tokens';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

// Progress ring geometry (reference: 94px outer / 7px stroke / 61px inner disc @1.8x).
const RING = 52;
const STROKE = 3.8;
const R = (RING - STROKE) / 2;
const CIRC = 2 * Math.PI * R;
const INNER = 34;
// The reference arc starts at 9 o'clock and runs clockwise, leaving its gap at the lower-left.
const ARC_START_DEG = 180; // SVG angle (0 = 3 o'clock)
// The reference draws step 2/3 as ~283deg of arc, so the visual fill is eased: p^0.6 (2/3 -> 0.78, 1 -> 1).
const ARC_EASE = 0.6;

const openOffer = (id: string) => router.push(`/offer/${id}`);
const openDining = () => router.push({ pathname: '/coming-soon', params: { title: 'Dining spots nearby' } });

type Props = { data: MonthlyHack };

function ProgressRing({ step, progress }: { step: number; progress: number }) {
  const p = useSharedValue(progress);

  useEffect(() => {
    p.value = withTiming(progress, { duration: 520, easing: Easing.out(Easing.cubic) });
  }, [progress, p]);

  const arcProps = useAnimatedProps(() => {
    const v = Math.min(1, Math.max(0, p.value));
    return {
      strokeDashoffset: CIRC * (1 - Math.pow(v, ARC_EASE)),
      strokeOpacity: v > 0.001 ? 1 : 0,
    };
  });

  return (
    <View style={styles.ring}>
      <Svg width={RING} height={RING}>
        <G transform={`rotate(${ARC_START_DEG} ${RING / 2} ${RING / 2})`}>
          <AnimatedCircle
            cx={RING / 2}
            cy={RING / 2}
            r={R}
            stroke={colors.teal}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={`${CIRC} ${CIRC}`}
            fill="none"
            animatedProps={arcProps}
          />
        </G>
      </Svg>
      <View style={styles.ringInner}>
        <Animated.Text key={step} entering={ZoomIn.springify().damping(13)} style={styles.ringStep}>
          {step}
        </Animated.Text>
      </View>
    </View>
  );
}

function ChecklistRow({
  label,
  done,
  index,
  onToggle,
}: {
  label: string;
  done: boolean;
  index: number;
  onToggle: () => void;
}) {
  const iconScale = useSharedValue(1);
  const iconOpacity = useSharedValue(1);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    iconScale.value = withSequence(
      withTiming(0.6, { duration: 90 }),
      withSpring(1, { damping: 10, stiffness: 260 }),
    );
    iconOpacity.value = withSequence(withTiming(0.4, { duration: 90 }), withTiming(1, { duration: 180 }));
  }, [done, iconScale, iconOpacity]);

  const iconStyle = useAnimatedStyle(() => ({
    opacity: iconOpacity.value,
    transform: [{ scale: iconScale.value }],
  }));

  return (
    <Animated.View entering={FadeInDown.delay(120 + index * 60).duration(320)} style={styles.checkRowWrap}>
    <PressableScale
      onPress={onToggle}
      scaleTo={0.985}
      style={styles.checkRow}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: done }}
      accessibilityLabel={label}
      hitSlop={{ top: 3, bottom: 3 }}
    >
      <Animated.View style={[styles.checkIcon, iconStyle]}>
        <Ionicons
          name={done ? 'checkmark-circle' : 'ellipse-outline'}
          size={12}
          color={done ? colors.teal : colors.heading}
        />
      </Animated.View>
      <Text style={styles.checkLabel}>{label}</Text>
    </PressableScale>
    </Animated.View>
  );
}

/** "May Hacks" — monthly hack card with progress ring, toggleable checklist, included brands and CTA. */
export function MonthlyHackCard({ data }: Props) {
  const [done, setDone] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(data.checklist.map((c) => [c.id, c.done])),
  );
  const initialDone = useMemo(() => data.checklist.filter((c) => c.done).length, [data.checklist]);
  const doneCount = data.checklist.reduce((n, c) => n + (done[c.id] ? 1 : 0), 0);

  // Seeded from data.step/totalSteps; each toggle moves the step by the change in completed items.
  const step = Math.max(0, Math.min(data.totalSteps, data.step + (doneCount - initialDone)));
  const progress = data.totalSteps > 0 ? step / data.totalSteps : 0;

  const toggle = useCallback((id: string) => setDone((d) => ({ ...d, [id]: !d[id] })), []);

  return (
    <View>
      <SectionHeader
        title={`${data.month} Hacks`}
        subtitle={data.subtitle}
        right={<Text style={styles.resets}>{data.resetsLabel}</Text>}
      />

      <Animated.View entering={FadeInDown.duration(380)} style={styles.cardShadow}>
        <View style={styles.card}>
          {/* Navy band */}
          <View style={styles.band}>
            <ProgressRing step={step} progress={progress} />
            <View style={styles.bandText}>
              <Text style={styles.kicker} numberOfLines={1}>{data.kicker}</Text>
              <Text style={styles.title} numberOfLines={1}>{data.title}</Text>
            </View>
            <Animated.View entering={ZoomIn.delay(160).springify().damping(14)} style={styles.valuePill}>
              <Text style={styles.value}>{data.value}</Text>
              <Text style={styles.valueLabel}>{data.valueLabel}</Text>
            </Animated.View>
          </View>

          {/* Body */}
          <View style={styles.body}>
            <Text style={styles.description}>{data.description}</Text>

            <View style={styles.checklist}>
              {data.checklist.map((c, i) => (
                <ChecklistRow
                  key={c.id}
                  index={i}
                  label={c.label}
                  done={!!done[c.id]}
                  onToggle={() => toggle(c.id)}
                />
              ))}
            </View>

            <Text style={styles.includedLabel}>INCLUDED BRANDS</Text>
            <View style={styles.brands}>
              {data.includedBrands.map((b, i) => (
                <Animated.View key={b.id} entering={FadeIn.delay(260 + i * 70).duration(320)}>
                  <PressableScale
                    scaleTo={0.92}
                    style={styles.brandLogo}
                    accessibilityLabel={`${b.brand} offer`}
                    onPress={() => openOffer(b.id)}
                  >
                    <Image source={b.logo} style={styles.brandImage} resizeMode="cover" />
                  </PressableScale>
                </Animated.View>
              ))}
            </View>

            <PressableScale style={styles.cta} accessibilityLabel={data.cta} onPress={openDining}>
              <Image source={images.icons.pushpin} style={styles.pin} resizeMode="contain" />
              <Text style={styles.ctaText} numberOfLines={1}>{data.cta}</Text>
              {/* mirror of the pin + gap so the label stays optically centred, as in the reference */}
              <View style={styles.pinSpacer} />
            </PressableScale>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const CARD_RADIUS = radius.md;

const styles = StyleSheet.create({
  resets: { fontFamily: fonts.inter.medium, fontSize: 15, lineHeight: 20, color: '#3B3932' },

  cardShadow: {
    marginHorizontal: layout.gutter,
    marginTop: 12,
    borderRadius: CARD_RADIUS,
    backgroundColor: colors.white,
    ...shadow.card,
  },
  card: { borderRadius: CARD_RADIUS, overflow: 'hidden', backgroundColor: colors.white },

  band: {
    height: 67,
    backgroundColor: colors.navy,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 16,
  },
  ring: { width: RING, height: RING, alignItems: 'center', justifyContent: 'center' },
  ringInner: {
    position: 'absolute',
    width: INNER,
    height: INNER,
    borderRadius: INNER / 2,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.soft,
    shadowOpacity: 0.25,
  },
  ringStep: { fontFamily: fonts.poppins.semibold, fontSize: 13, lineHeight: 18, color: colors.navy },

  bandText: { flex: 1, marginLeft: 12, marginRight: 8, marginTop: -5 },
  kicker: { fontFamily: fonts.poppins.regular, fontSize: 11, lineHeight: 14, color: colors.yellow },
  title: { marginTop: 2.5, fontFamily: fonts.poppins.semibold, fontSize: 14, lineHeight: 20, color: colors.white },

  valuePill: {
    width: 80,
    height: 44,
    borderRadius: radius.md,
    paddingTop: 2.6,
    backgroundColor: colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: { fontFamily: fonts.poppins.regular, fontSize: 18.5, lineHeight: 22, color: colors.heading },
  valueLabel: { marginTop: 3.6, fontFamily: fonts.poppins.regular, fontSize: 12, lineHeight: 16, color: colors.heading },

  body: { paddingTop: 17.8, paddingHorizontal: 16, paddingBottom: 15.2 },
  description: { fontFamily: fonts.inter.regular, fontSize: 11, lineHeight: 13, color: colors.heading },

  checklist: { marginTop: 16.2, gap: 5 },
  checkRowWrap: { alignSelf: 'flex-start' },
  checkRow: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start' },
  checkIcon: { width: 12, height: 12, marginLeft: -1, alignItems: 'center', justifyContent: 'center' },
  checkLabel: { marginLeft: 7, fontFamily: fonts.inter.regular, fontSize: 11, lineHeight: 16, color: colors.heading },

  includedLabel: {
    marginTop: 11.2,
    fontFamily: fonts.inter.regular,
    fontSize: 11,
    lineHeight: 14,
    color: colors.heading,
  },
  brands: { marginTop: 10.4, flexDirection: 'row', gap: 12 },
  brandLogo: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.white, ...shadow.soft },
  brandImage: { width: 40, height: 40, borderRadius: 20 },

  cta: {
    marginTop: 20.7,
    height: 49,
    borderRadius: radius.md,
    backgroundColor: colors.ctaYellow,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pin: { width: 17, height: 23, marginRight: 10.5 },
  pinSpacer: { width: 27.5 },
  ctaText: { fontFamily: fonts.poppins.semibold, fontSize: 16.5, lineHeight: 22, color: colors.textPrimary },
});
