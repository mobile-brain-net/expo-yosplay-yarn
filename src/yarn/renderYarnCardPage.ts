import { yarnColors } from '../theme/yarnColors';
import { stitchFeelForGap, stitchGapForNeedleMm } from './stitchGapForNeedleMm';
import type { YarnNeedle } from './yarnTypes';

function escapeYarnPage(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function renderYarnCardPage(input: {
  needles: readonly YarnNeedle[];
  held: YarnNeedle;
}): string {
  const gap = stitchGapForNeedleMm(input.held.millimetre);
  const feel = stitchFeelForGap(gap);
  const feelLine =
    feel === 'tighter'
      ? 'Stitches sit tighter than the gauge window.'
      : feel === 'looser'
        ? 'Stitches sit looser than the gauge window.'
        : 'Stitches sit on the gauge window marks.';

  const sizeLines = input.needles
    .map((needle) => {
      const match = needle.matched ? 'Matched' : 'Not matched';
      return `<li><span>${escapeYarnPage(needle.sizeLabel)} · ${escapeYarnPage(needle.shaft)}</span><em>${escapeYarnPage(match)}</em></li>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: ${yarnColors.swamp}; color: ${yarnColors.mark}; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .lead { color: ${yarnColors.orange}; font-size: 16px; line-height: 1.4; margin: 0 0 6px; }
  h2 { font-size: 13px; letter-spacing: 0.4px; text-transform: uppercase; color: ${yarnColors.gold}; margin: 22px 0 0; }
  ul { list-style: none; padding: 0; margin: 0; }
  li { padding: 10px 0; border-top: 1px solid rgba(240, 112, 0, 0.35); font-size: 17px; }
  em { font-style: normal; display: block; margin-top: 2px; color: ${yarnColors.orange}; font-size: 13px; }
</style>
</head>
<body>
  <h1>Yarn card</h1>
  <p class="lead">Held needle ${escapeYarnPage(input.held.sizeLabel)} ${escapeYarnPage(input.held.shaft)}.</p>
  <p class="lead">${escapeYarnPage(feelLine)}</p>
  <h2>Sizes</h2>
  <ul>${sizeLines}</ul>
</body>
</html>`;
}
