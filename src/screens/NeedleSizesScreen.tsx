import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { YarnStackParamList } from '../navigation/YarnNavigator';
import { yarnColors } from '../theme/yarnColors';
import { chooseNeedleSize, clearNeedleMatch, markNeedleMatch, useYarnCard } from '../yarn';

type Props = NativeStackScreenProps<YarnStackParamList, 'NeedleSizes'>;

export function NeedleSizesScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { needles, held } = useYarnCard();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28, paddingHorizontal: 20, paddingTop: 12 }}
    >
      <Text style={styles.lead}>Each size, and whether it matched the gauge window.</Text>
      {needles.map((needle) => {
        const heldNow = needle.id === held.id;
        return (
          <View key={needle.id} style={styles.row}>
            <Pressable
              accessibilityRole="button"
              onPress={() => chooseNeedleSize(needle.id)}
              style={styles.pickSize}
            >
              <Text style={styles.size}>{needle.sizeLabel}</Text>
              <Text style={styles.shaft}>{needle.shaft}</Text>
              <Text style={styles.flag}>{needle.matched ? 'Matched' : 'Not matched'}</Text>
              {heldNow ? <Text style={styles.held}>Held on the card</Text> : null}
            </Pressable>
            {needle.matched ? (
              <Pressable
                accessibilityRole="button"
                onPress={() => clearNeedleMatch(needle.id)}
                style={styles.ghost}
              >
                <Text style={styles.ghostLabel}>Clear mark</Text>
              </Pressable>
            ) : (
              <Pressable
                accessibilityRole="button"
                onPress={() => markNeedleMatch(needle.id)}
                style={styles.mark}
              >
                <Text style={styles.markLabel}>Mark matched</Text>
              </Pressable>
            )}
          </View>
        );
      })}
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: yarnColors.swamp,
  },
  lead: {
    color: yarnColors.orange,
    fontSize: 15,
    lineHeight: 21,
    marginBottom: 16,
  },
  row: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(240, 112, 0, 0.35)',
    paddingVertical: 12,
  },
  pickSize: {
    paddingBottom: 8,
  },
  size: {
    color: yarnColors.mark,
    fontSize: 20,
    fontWeight: '700',
  },
  shaft: {
    color: yarnColors.gold,
    fontSize: 14,
    marginTop: 2,
  },
  flag: {
    color: yarnColors.orange,
    fontSize: 14,
    marginTop: 4,
  },
  held: {
    color: yarnColors.mark,
    fontSize: 12,
    marginTop: 4,
    opacity: 0.75,
  },
  mark: {
    backgroundColor: yarnColors.orange,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  markLabel: {
    color: yarnColors.swamp,
    fontWeight: '700',
  },
  ghost: {
    borderColor: yarnColors.gold,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  ghostLabel: {
    color: yarnColors.mark,
    fontWeight: '700',
  },
  link: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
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
