import { Canvas, Path, Rect } from '@shopify/react-native-skia';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { yarnColors } from '../theme/yarnColors';
import { GAUGE_WINDOW_GAP } from './yarnTypes';
import { gaugeSashPath, knitLoopPath, letterYPath } from './yarnPath';

export const GAUGE_VIEW_HEIGHT = 430;

type Props = {
  stitchGap: number;
  showWindow: boolean;
};

export function GaugeWindowView({ stitchGap, showWindow }: Props) {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.max(320, screenWidth);
  const height = GAUGE_VIEW_HEIGHT;
  const clothLeft = 22;
  const clothTop = 58;
  const clothWidth = width - 44;
  const clothHeight = height - 78;
  const loops: { x: number; y: number }[] = [];
  const startY = clothTop + stitchGap * 0.9;
  for (let row = 0; startY + row * stitchGap < clothTop + clothHeight - stitchGap * 0.4; row += 1) {
    const offset = row % 2 === 0 ? 0 : stitchGap * 0.5;
    for (let col = 0; clothLeft + 18 + offset + col * stitchGap < clothLeft + clothWidth - 18; col += 1) {
      loops.push({
        x: clothLeft + 18 + offset + col * stitchGap,
        y: startY + row * stitchGap,
      });
    }
  }

  const windowLeft = width / 2 - 78;
  const windowTop = 118;
  const windowWidth = 156;
  const windowHeight = 176;
  const sash = gaugeSashPath(windowLeft, windowTop, windowWidth, windowHeight, 14);
  const mark = letterYPath(width / 2 - 12, 12, 24);
  const loopColor = stitchGap < GAUGE_WINDOW_GAP ? yarnColors.loopTight : stitchGap > GAUGE_WINDOW_GAP ? yarnColors.loopLoose : yarnColors.gold;

  const ticks: { x: number; y: number }[] = [];
  if (showWindow) {
    for (let i = 1; windowLeft + 22 + i * GAUGE_WINDOW_GAP < windowLeft + windowWidth - 18; i += 1) {
      ticks.push({ x: windowLeft + 22 + i * GAUGE_WINDOW_GAP, y: windowTop + 28 });
    }
  }

  return (
    <View style={[styles.wrap, { width, height }]}>
      <Canvas style={{ width, height }}>
        <Rect x={0} y={0} width={width} height={height} color={yarnColors.swamp} />
        <Path path={mark} color={yarnColors.gold} />
        <Rect x={clothLeft} y={clothTop} width={clothWidth} height={clothHeight} color={yarnColors.cloth} />
        {loops.map((loop, index) => (
          <Path key={`loop-${index}`} path={knitLoopPath(loop.x, loop.y, stitchGap)} color={loopColor} />
        ))}
        {showWindow ? (
          <>
            <Rect
              x={windowLeft + 14}
              y={windowTop + 14}
              width={windowWidth - 28}
              height={windowHeight - 28}
              color={yarnColors.windowInner}
            />
            <Path path={sash} color={yarnColors.gold} />
            {ticks.map((tick, index) => (
              <Rect
                key={`tick-${index}`}
                x={tick.x}
                y={tick.y}
                width={2}
                height={windowHeight - 56}
                color={yarnColors.gold}
              />
            ))}
          </>
        ) : null}
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignSelf: 'center',
  },
});
