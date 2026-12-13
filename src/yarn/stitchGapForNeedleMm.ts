import type { NeedleMillimetre } from './yarnTypes';
import { GAUGE_WINDOW_GAP } from './yarnTypes';

const GAPS: Record<NeedleMillimetre, number> = {
  2.25: 12,
  2.75: 16,
  3.25: GAUGE_WINDOW_GAP,
  3.75: 25,
  4.25: 31,
  4.75: 38,
};

export function stitchGapForNeedleMm(millimetre: NeedleMillimetre): number {
  return GAPS[millimetre];
}

export function stitchFeelForGap(gap: number): 'tighter' | 'matched' | 'looser' {
  if (gap < GAUGE_WINDOW_GAP) {
    return 'tighter';
  }
  if (gap > GAUGE_WINDOW_GAP) {
    return 'looser';
  }
  return 'matched';
}
