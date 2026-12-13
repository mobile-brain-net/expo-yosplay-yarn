export type NeedleMillimetre = 2.25 | 2.75 | 3.25 | 3.75 | 4.25 | 4.75;

export type YarnNeedle = {
  id: string;
  millimetre: NeedleMillimetre;
  sizeLabel: string;
  shaft: string;
  matched: boolean;
};

export type YarnCard = {
  needles: YarnNeedle[];
  heldNeedleId: string;
};

export const GAUGE_WINDOW_GAP = 20;

export function seedYarnNeedles(): YarnNeedle[] {
  return [
    { id: 'needle-birch-225', millimetre: 2.25, sizeLabel: '2.25 mm', shaft: 'Birch', matched: false },
    { id: 'needle-ash-275', millimetre: 2.75, sizeLabel: '2.75 mm', shaft: 'Ash', matched: false },
    { id: 'needle-maple-325', millimetre: 3.25, sizeLabel: '3.25 mm', shaft: 'Maple', matched: false },
    { id: 'needle-oak-375', millimetre: 3.75, sizeLabel: '3.75 mm', shaft: 'Oak', matched: false },
    { id: 'needle-beech-425', millimetre: 4.25, sizeLabel: '4.25 mm', shaft: 'Beech', matched: false },
    { id: 'needle-walnut-475', millimetre: 4.75, sizeLabel: '4.75 mm', shaft: 'Walnut', matched: false },
  ];
}

export function seedYarnCard(): YarnCard {
  const needles = seedYarnNeedles();
  return {
    needles,
    heldNeedleId: needles[2]!.id,
  };
}
