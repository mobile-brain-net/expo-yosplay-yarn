import { Canvas, Path, Rect } from '@shopify/react-native-skia';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { yarnColors } from '../theme/yarnColors';
import { GAUGE_WINDOW_GAP } from './yarnTypes';
import { knitLoopPath } from './yarnPath';

type Props = {
  stitchGap: number;
};

export function FullSwatchView({ stitchGap }: Props) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const loops: { x: number; y: number }[] = [];
  const startY = insets.top + stitchGap * 0.7;
  for (let row = 0; startY + row * stitchGap < height - insets.bottom - stitchGap * 0.2; row += 1) {
    const offset = row % 2 === 0 ? 0 : stitchGap * 0.5;
    for (let col = 0; 16 + offset + col * stitchGap < width - 12; col += 1) {
      loops.push({
        x: 16 + offset + col * stitchGap,
        y: startY + row * stitchGap,
      });
    }
  }
  const loopColor = stitchGap < GAUGE_WINDOW_GAP ? yarnColors.loopTight : stitchGap > GAUGE_WINDOW_GAP ? yarnColors.loopLoose : yarnColors.gold;

  return (
    <View style={[styles.wrap, { width, height }]}>
      <Canvas style={{ width, height }}>
        <Rect x={0} y={0} width={width} height={height} color={yarnColors.cloth} />
        {loops.map((loop, index) => (
          <Path key={`full-${index}`} path={knitLoopPath(loop.x, loop.y, stitchGap)} color={loopColor} />
        ))}
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
  },
});
