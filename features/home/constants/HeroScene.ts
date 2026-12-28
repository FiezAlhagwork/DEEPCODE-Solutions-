import type { HeroRingSlot, HeroSceneState } from "../types/HeroScene";

/** The floor's height in the scene; the laptop and the server stand on it. */
export const HERO_FLOOR_Y = -5.6;

/**
 * From this width (1000px) up the scene sits beside the text instead of above
 * it. The same number is written out in the `min-[62.5rem]:` classes of
 * `Hero.tsx` and `HeroStage.tsx`, where Tailwind needs to see it literally; in
 * rem, because it can't order px breakpoints against its own.
 */
export const HERO_SIDE_BY_SIDE_QUERY = "(min-width: 62.5rem)";

/**
 * How the scene is framed above the text, beside it, and above it on a canvas
 * too narrow for the full ring (phones). `ring` is the
 * turntable's half-width, `wide` what the laptop adds to it at the front,
 * `shift` how far the scene moves away from the text, `fit` how much width the
 * camera keeps in view.
 */
export const heroFraming = {
  stacked: { ring: 10.4, wide: 3.2, shift: 0, fit: 1.45, symbol: [7.4, 4.1] },
  narrow: { ring: 9, wide: 1.6, shift: 0, fit: 1.52, symbol: [5.8, 5] },
  beside: { ring: 9, wide: 1.6, shift: 1.5, fit: 1.85, symbol: [5.8, 5] },
};

/** How long the scene rests on one state before moving to the next. */
export const HERO_STATE_SECONDS = 3;

/** Characters per second; the whole snippet has to fit in one state. */
export const HERO_TYPING_SPEED = 60;

/** How quickly the ring turns to the next device; higher is faster. */
export const HERO_TURN_SPEED = 4.2;

// The word under each state comes from messages/<locale>.json, keyed by `key` under
// `hero.scene.tabs`. The laptop's screen changes with the state too: one
// painter per state, in this order, in `utils/HeroModels.ts`.
export const heroSceneStates: HeroSceneState[] = [
  { key: "code", front: 0 },
  { key: "website", front: 0 },
  { key: "app", front: 1 },
  { key: "server", front: 2 },
];

// The turntable: the three devices share one ring, 120 degrees apart, and only
// ever move along it, which is why they never cross.
export const heroRing: HeroRingSlot[] = [
  {
    device: "laptop",
    y: -5.6,
    lift: 0,
    advance: 0,
    frontScale: 0.98,
    backScale: 0.72,
    turn: 0.16,
  },
  {
    device: "phone",
    y: -2.3,
    lift: 1.7,
    advance: 3,
    frontScale: 1.16,
    backScale: 0.76,
    turn: -0.24,
  },
  {
    device: "server",
    y: -5.6,
    lift: 0,
    advance: 0,
    frontScale: 1.1,
    backScale: 0.76,
    turn: 0.4,
  },
];

/**
 * Where the code sits on the laptop's 1024x640 screen, in its pixels. `advance`
 * is one character's width in JetBrains Mono at `fontSize`.
 */
export const heroCodeLayout = {
  background: "#140a20",
  left: 150,
  baseline: 116,
  lineHeight: 51,
  fontSize: 33,
  advance: 19.8,
};

// The code typed on the laptop. Pieces alternate keyword / plain; anything
// that opens with a quote is coloured as a string.
export const heroCodeLines: string[][] = [
  ["import", " { deep } ", "from", ' "code"'],
  [],
  ["const", " site = deep.build({"],
  ["", "  design:  ", '"simple"', ","],
  ["", "  servers: ", '"reliable"', ","],
  ["", "  quality: ", '"high"', ","],
  ["", "})"],
  [],
  ["await", " site.test()"],
  ["await", " site.deploy()"],
];
