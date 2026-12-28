import { heroRing } from "../constants/HeroScene";
import type { HeroRingPose } from "../types/HeroScene";

/**
 * How much wider the ring gets halfway between two states. At the design's own
 * radius a corner of the laptop passes through the server there; at rest this
 * adds nothing, so the four states sit exactly where the design puts them.
 */
const CLEARANCE = 0.45;

/**
 * Where a device is when the ring has turned by `phase` (in thirds of a turn).
 * `reach` is the ring's half-width at rest; `turn` scales the angle the device faces at the front.
 */
export function ringPose(
  index: number,
  phase: number,
  reach: number,
  turn = 1,
): HeroRingPose {
  const slot = heroRing[index];
  const angle = ((index - phase) * Math.PI * 2) / 3;
  const cosine = Math.cos(angle);
  const linear = Math.max(0, Math.min(1, (cosine + 0.5) / 1.5));
  const radius = 1 + CLEARANCE * Math.sin(phase * Math.PI) ** 2;
  const weight = linear * linear * (3 - 2 * linear);

  return {
    x: Math.sin(angle) * reach * radius,
    y: slot.y + weight * slot.lift,
    z: -5 + cosine * 5 * radius + weight * slot.advance,
    rotation: -Math.sin(angle) * 0.58 + slot.turn * weight * turn,
    scale: slot.backScale + (slot.frontScale - slot.backScale) * weight,
    weight,
  };
}

/** The next phase that puts `front` forward, going the short way round. */
export function nextPhase(phase: number, front: number) {
  const steps = (((front - phase) % 3) + 3) % 3;
  return phase + (steps === 2 ? -1 : steps);
}
