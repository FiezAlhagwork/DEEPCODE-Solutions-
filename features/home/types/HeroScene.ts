import type { Messages } from "next-intl";
import type { CanvasTexture } from "three";

/** `key` resolves against the `hero.scene.tabs` message namespace. */
export type HeroSceneTab = keyof Messages["hero"]["scene"]["tabs"];

export type HeroSceneDirection = "rtl" | "ltr";

/** Everything written on the devices' screens, already translated. */
export type HeroSceneLabels = {
  appGreeting: string;
  addToCart: string;
  store: { name: string; headline: string; cta: string };
  dashboard: { title: string; menu: string[]; stats: string[] };
  monitoring: { title: string; status: string; gauges: string[] };
};

export type HeroSceneFonts = {
  sans: string;
  mono: string;
};

export type HeroSceneProps = {
  active: number;
  /** Whether the scene still moves on to the next state by itself. */
  autoPlay: boolean;
  onAdvance: () => void;
  /** Called every frame with how much of the current state has passed, 0 to 1. */
  onProgress: (progress: number) => void;
};

export type HeroSceneOptions = {
  container: HTMLElement;
  labels: HeroSceneLabels;
  direction: HeroSceneDirection;
  fonts: HeroSceneFonts;
  /** Phones: lighter shadows, and a cap on the resolution. */
  lowPower: boolean;
  reducedMotion: boolean;
  onAdvance: () => void;
  onProgress: (progress: number) => void;
};

export type HeroSceneController = {
  setState: (index: number) => void;
  setAutoPlay: (autoPlay: boolean) => void;
  dispose: () => void;
};

export type HeroDevice = "laptop" | "phone" | "server";

export type HeroSceneState = {
  key: HeroSceneTab;
  /** Index in `heroRing` of the device this state brings to the front. */
  front: number;
};

/** One device's place on the turntable; indexes are 120 degrees apart. */
export type HeroRingSlot = {
  device: HeroDevice;
  y: number;
  /** Height gained on the way to the front. */
  lift: number;
  /** Extra step towards the camera at the front. */
  advance: number;
  frontScale: number;
  backScale: number;
  /** Rotation around Y once at the front. */
  turn: number;
};

export type HeroRingPose = {
  x: number;
  y: number;
  z: number;
  rotation: number;
  scale: number;
  /** 0 at the back of the ring, 1 at the front. */
  weight: number;
};

/** What the screens are painted with: the 2D context plus text and direction. */
export type HeroPaintContext = {
  g: CanvasRenderingContext2D;
  w: number;
  h: number;
  direction: HeroSceneDirection;
  fonts: HeroSceneFonts;
  labels: HeroSceneLabels;
};

export type HeroPainter = (context: HeroPaintContext) => void;

export type HeroPaintedTexture = {
  texture: CanvasTexture;
  repaint: () => void;
};
