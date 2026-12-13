import { Skia } from '@shopify/react-native-skia';

export type BuiltYarnPath = ReturnType<ReturnType<typeof Skia.PathBuilder.Make>['build']>;

export function yarnPath(draw: (builder: ReturnType<typeof Skia.PathBuilder.Make>) => void): BuiltYarnPath {
  const builder = Skia.PathBuilder.Make();
  draw(builder);
  return builder.build();
}

export function letterYPath(x: number, y: number, size: number): BuiltYarnPath {
  const sx = (u: number) => x + (u / 100) * size;
  const sy = (u: number) => y + (u / 100) * size;
  return yarnPath((b) => {
    b.moveTo(sx(8), sy(8));
    b.lineTo(sx(28), sy(8));
    b.lineTo(sx(50), sy(42));
    b.lineTo(sx(72), sy(8));
    b.lineTo(sx(92), sy(8));
    b.lineTo(sx(58), sy(58));
    b.lineTo(sx(58), sy(92));
    b.lineTo(sx(42), sy(92));
    b.lineTo(sx(42), sy(58));
    b.close();
  });
}

export function knitLoopPath(cx: number, cy: number, gap: number): BuiltYarnPath {
  const half = gap * 0.42;
  const rise = gap * 0.55;
  return yarnPath((b) => {
    b.moveTo(cx - half, cy + rise * 0.35);
    b.quadTo(cx - half * 0.7, cy - rise * 0.15, cx - half * 0.2, cy - rise);
    b.quadTo(cx, cy - rise * 0.55, cx + half * 0.2, cy - rise);
    b.quadTo(cx + half * 0.7, cy - rise * 0.15, cx + half, cy + rise * 0.35);
    b.quadTo(cx + half * 0.35, cy + rise * 0.08, cx, cy + rise * 0.22);
    b.quadTo(cx - half * 0.35, cy + rise * 0.08, cx - half, cy + rise * 0.35);
    b.close();
  });
}

export function gaugeSashPath(x: number, y: number, w: number, h: number, rim: number): BuiltYarnPath {
  return yarnPath((b) => {
    b.moveTo(x, y);
    b.lineTo(x + w, y);
    b.lineTo(x + w, y + h);
    b.lineTo(x, y + h);
    b.close();
    b.moveTo(x + rim, y + rim);
    b.lineTo(x + rim, y + h - rim);
    b.lineTo(x + w - rim, y + h - rim);
    b.lineTo(x + w - rim, y + rim);
    b.close();
  });
}

export function skeinCoilPath(cx: number, cy: number, radius: number): BuiltYarnPath {
  return yarnPath((b) => {
    b.moveTo(cx + radius, cy);
    b.quadTo(cx + radius, cy + radius, cx, cy + radius);
    b.quadTo(cx - radius, cy + radius, cx - radius, cy);
    b.quadTo(cx - radius, cy - radius * 0.7, cx, cy - radius * 0.55);
    b.quadTo(cx + radius * 0.55, cy - radius * 0.35, cx + radius * 0.5, cy);
    b.quadTo(cx + radius * 0.45, cy + radius * 0.4, cx, cy + radius * 0.45);
    b.quadTo(cx - radius * 0.35, cy + radius * 0.35, cx - radius * 0.3, cy);
  });
}
