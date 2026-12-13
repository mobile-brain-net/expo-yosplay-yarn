import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { YarnStackParamList } from '../navigation/YarnNavigator';
import { yarnColors } from '../theme/yarnColors';
import { FullSwatchView, useYarnCard } from '../yarn';

type Props = NativeStackScreenProps<YarnStackParamList, 'FullSwatch'>;

export function FullSwatchScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { held, stitchGap, stitchFeel } = useYarnCard();
  const feel =
    stitchFeel === 'tighter' ? 'tighter' : stitchFeel === 'looser' ? 'looser' : 'on the window';

  return (
    <View style={styles.root}>
      <FullSwatchView stitchGap={stitchGap} />
      <View style={[styles.bar, { paddingBottom: insets.bottom + 12 }]}>
        <Text style={styles.lead}>
          {held.sizeLabel} fills the screen. Stitches {feel}.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('NeedleSizes')}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Open sizes list</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: yarnColors.cloth,
  },
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: 'rgba(0, 25, 30, 0.82)',
  },
  lead: {
    color: yarnColors.mark,
    textAlign: 'center',
    marginBottom: 10,
    fontSize: 15,
  },
  link: {
    backgroundColor: yarnColors.orange,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  linkLabel: {
    color: yarnColors.swamp,
    fontSize: 16,
    fontWeight: '700',
  },
});
