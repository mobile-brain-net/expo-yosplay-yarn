import AsyncStorage from '@react-native-async-storage/async-storage';

import { seedYarnCard, seedYarnNeedles, type YarnCard, type YarnNeedle } from './yarnTypes';

const STORAGE_KEY = 'yosplay.yarn.card.v1';

type YarnSnapshot = {
  ready: boolean;
  card: YarnCard;
};

type Listener = () => void;

let card: YarnCard = seedYarnCard();
let ready = false;
let snapshot: YarnSnapshot = { ready, card };
const listeners = new Set<Listener>();
let hydratePromise: Promise<void> | null = null;
let writeChain: Promise<void> = Promise.resolve();

function commit(next: YarnCard, isReady: boolean) {
  card = next;
  ready = isReady;
  snapshot = { ready, card };
  listeners.forEach((listener) => listener());
}

function persist() {
  const payload = JSON.stringify(card);
  writeChain = writeChain
    .then(() => AsyncStorage.setItem(STORAGE_KEY, payload))
    .then(() => undefined)
    .catch(() => undefined);
}

function isNeedleMillimetre(value: unknown): value is YarnNeedle['millimetre'] {
  return value === 2.25 || value === 2.75 || value === 3.25 || value === 3.75 || value === 4.25 || value === 4.75;
}

function normalizeNeedle(entry: unknown, fallback: YarnNeedle): YarnNeedle {
  if (!entry || typeof entry !== 'object') {
    return fallback;
  }
  const row = entry as Partial<YarnNeedle>;
  return {
    ...fallback,
    matched: row.matched === true,
    millimetre: isNeedleMillimetre(row.millimetre) ? row.millimetre : fallback.millimetre,
    sizeLabel: typeof row.sizeLabel === 'string' ? row.sizeLabel : fallback.sizeLabel,
    shaft: typeof row.shaft === 'string' ? row.shaft : fallback.shaft,
  };
}

function normalizeCard(value: unknown): YarnCard {
  const seeded = seedYarnCard();
  if (!value || typeof value !== 'object') {
    return seeded;
  }
  const raw = value as Partial<YarnCard>;
  const needles = seedYarnNeedles().map((fallback) => {
    const found = Array.isArray(raw.needles)
      ? raw.needles.find((item) => item && typeof item === 'object' && (item as YarnNeedle).id === fallback.id)
      : undefined;
    return normalizeNeedle(found, fallback);
  });
  const held =
    typeof raw.heldNeedleId === 'string' && needles.some((needle) => needle.id === raw.heldNeedleId)
      ? raw.heldNeedleId
      : seeded.heldNeedleId;
  return { needles, heldNeedleId: held };
}

export function subscribeYarnCard(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getYarnSnapshot(): YarnSnapshot {
  return snapshot;
}

export function hydrateYarnCard(): Promise<void> {
  if (!hydratePromise) {
    hydratePromise = loadYarnCard();
  }
  return hydratePromise;
}

async function loadYarnCard(): Promise<void> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      commit(seedYarnCard(), true);
      persist();
      return;
    }
    commit(normalizeCard(JSON.parse(raw) as unknown), true);
  } catch {
    commit(seedYarnCard(), true);
  }
}

export function heldYarnNeedle(cardState: YarnCard): YarnNeedle {
  return cardState.needles.find((needle) => needle.id === cardState.heldNeedleId) ?? cardState.needles[0]!;
}

export function chooseNeedleSize(needleId: string): YarnNeedle | null {
  const needle = card.needles.find((row) => row.id === needleId);
  if (!needle) {
    return null;
  }
  if (card.heldNeedleId === needleId) {
    return needle;
  }
  commit({ ...card, heldNeedleId: needleId }, ready);
  persist();
  return needle;
}

export function stepHeldNeedle(direction: -1 | 1): YarnNeedle | null {
  const index = card.needles.findIndex((row) => row.id === card.heldNeedleId);
  const nextIndex = Math.min(card.needles.length - 1, Math.max(0, index + direction));
  const next = card.needles[nextIndex];
  if (!next) {
    return null;
  }
  return chooseNeedleSize(next.id);
}

/** Mark this size as the one that matched the gauge window. Clears other marks. */
export function markNeedleMatch(needleId: string): YarnNeedle | null {
  const needle = card.needles.find((row) => row.id === needleId);
  if (!needle) {
    return null;
  }
  const needles = card.needles.map((row) => ({
    ...row,
    matched: row.id === needleId,
  }));
  commit({ needles, heldNeedleId: needleId }, ready);
  persist();
  return needles.find((row) => row.id === needleId) ?? null;
}

export function clearNeedleMatch(needleId: string): YarnNeedle | null {
  const needle = card.needles.find((row) => row.id === needleId);
  if (!needle || !needle.matched) {
    return needle ?? null;
  }
  const needles = card.needles.map((row) => (row.id === needleId ? { ...row, matched: false } : row));
  commit({ ...card, needles }, ready);
  persist();
  return needles.find((row) => row.id === needleId) ?? null;
}
