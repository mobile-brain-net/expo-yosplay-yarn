import { useSyncExternalStore } from 'react';

import { stitchFeelForGap, stitchGapForNeedleMm } from './stitchGapForNeedleMm';
import { getYarnSnapshot, heldYarnNeedle, subscribeYarnCard } from './yarnStore';
import type { YarnNeedle } from './yarnTypes';

export function useYarnCard(): {
  ready: boolean;
  needles: readonly YarnNeedle[];
  held: YarnNeedle;
  stitchGap: number;
  stitchFeel: 'tighter' | 'matched' | 'looser';
  matchedNeedle: YarnNeedle | null;
} {
  const snapshot = useSyncExternalStore(subscribeYarnCard, getYarnSnapshot, getYarnSnapshot);
  const held = heldYarnNeedle(snapshot.card);
  const stitchGap = stitchGapForNeedleMm(held.millimetre);
  const matchedNeedle = snapshot.card.needles.find((needle) => needle.matched) ?? null;

  return {
    ready: snapshot.ready,
    needles: snapshot.card.needles,
    held,
    stitchGap,
    stitchFeel: stitchFeelForGap(stitchGap),
    matchedNeedle,
  };
}
