import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { YarnStackParamList } from '../navigation/YarnNavigator';
import { yarnColors } from '../theme/yarnColors';
import { GaugeWindowView, markNeedleMatch, stepHeldNeedle, useYarnCard } from '../yarn';

type Props = NativeStackScreenProps<YarnStackParamList, 'GaugeCard'>;

export function GaugeCardScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { held, stitchFeel, matchedNeedle, stitchGap } = useYarnCard();

  const feelLine =
    stitchFeel === 'tighter'
      ? 'Stitches draw tighter than the window.'
      : stitchFeel === 'looser'
        ? 'Stitches draw looser than the window.'
        : 'Stitches sit on the window marks.';

  const matchLine = matchedNeedle
    ? `Marked match: ${matchedNeedle.sizeLabel} ${matchedNeedle.shaft}.`
    : 'No size is marked as a match yet.';

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
    >
      <GaugeWindowView stitchGap={stitchGap} showWindow />
      <View style={styles.content}>
        <Text style={styles.size}>
          {held.sizeLabel} · {held.shaft}
        </Text>
        <Text style={styles.notice}>{feelLine}</Text>
        <Text style={styles.hint}>Change the needle. The swatch tightens or opens. Mark the size that matched the window.</Text>
        <Text style={styles.match}>{matchLine}</Text>

        <View style={styles.row}>
          <Pressable
            accessibilityRole="button"
            onPress={() => stepHeldNeedle(-1)}
            style={styles.step}
          >
            <Text style={styles.stepLabel}>Smaller needle</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => stepHeldNeedle(1)}
            style={styles.step}
          >
            <Text style={styles.stepLabel}>Larger needle</Text>
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => markNeedleMatch(held.id)}
          style={styles.fill}
        >
          <Text style={styles.fillLabel}>Mark this size matched</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('NeedleSizes')}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Open sizes list</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('FullSwatch')}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Open full swatch</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('YarnCardPage')}
          style={styles.record}
        >
          <Text style={styles.recordLabel}>Open yarn card</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: yarnColors.swamp,
  },
  content: {
    paddingHorizontal: 20,
  },
  size: {
    color: yarnColors.mark,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 4,
  },
  notice: {
    color: yarnColors.orange,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 8,
  },
  hint: {
    color: yarnColors.mark,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
    opacity: 0.8,
  },
  match: {
    color: yarnColors.gold,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  step: {
    flex: 1,
    backgroundColor: 'rgba(240, 112, 0, 0.18)',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  stepLabel: {
    color: yarnColors.mark,
    fontSize: 15,
    fontWeight: '700',
  },
  fill: {
    backgroundColor: yarnColors.orange,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  fillLabel: {
    color: yarnColors.swamp,
    fontSize: 16,
    fontWeight: '700',
  },
  link: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  linkLabel: {
    color: yarnColors.mark,
    fontSize: 16,
    fontWeight: '700',
  },
  record: {
    borderColor: yarnColors.gold,
    borderWidth: 1.5,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  recordLabel: {
    color: yarnColors.mark,
    fontSize: 16,
    fontWeight: '700',
  },
});
