import { useEffect, useRef } from "react";
import { useEntrance } from "@/hooks/UseEntrance";
import { useReducedMotion } from "@/hooks/UseReducedMotion";
import { startAboutCircuit } from "../utils/AboutCircuit";

/** How long the entrances in About.module.css take, start to finish. */
const TEXT_MS = 1300;
const CIRCUIT_MS = 2300;

/** Refs for the About section's parts, with its wires and pulses running for
 *  as long as it is mounted. The text and the circuit enter separately: on a
 *  phone the processor is still below the screen when the text is reached. */
export function useAboutCircuit() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<SVGRectElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const wiresRef = useRef<SVGGElement>(null);
  const pulsesRef = useRef<SVGGElement>(null);
  const reducedMotion = useReducedMotion();
  const textEntrance = useEntrance("about-text", textRef, 0.3, TEXT_MS);
  const circuitEntrance = useEntrance(
    "about-circuit",
    chipRef,
    0.6,
    CIRCUIT_MS,
  );
  const ready = circuitEntrance === "done";

  useEffect(() => {
    const wrap = wrapRef.current;
    const top = topRef.current;
    const chip = chipRef.current;
    const body = bodyRef.current;
    const cards = cardsRef.current;
    const wires = wiresRef.current;
    const pulses = pulsesRef.current;
    if (!wrap || !top || !chip || !body || !cards || !wires || !pulses) return;

    return startAboutCircuit(
      {
        wrap,
        top,
        chip,
        body,
        cards: Array.from(cards.children) as HTMLElement[],
        wires: Array.from(wires.children) as SVGPathElement[],
        pulses: Array.from(pulses.children) as SVGPathElement[],
      },
      reducedMotion,
      ready,
    );
  }, [reducedMotion, ready]);

  return {
    wrapRef,
    topRef,
    textRef,
    chipRef,
    bodyRef,
    cardsRef,
    wiresRef,
    pulsesRef,
    textEntrance,
    circuitEntrance,
  };
}
