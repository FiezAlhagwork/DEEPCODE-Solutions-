import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/UseReducedMotion";
import { startServicesBelt } from "../utils/ServicesBelt";

/** Refs for the services section and its conveyor, which runs for as long as it
 *  is mounted, and the service now at the light line. */
export function useServicesBelt(rtl: boolean) {
  const sectionRef = useRef<HTMLElement>(null);
  const beltRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const belt = beltRef.current;
    if (!section || !belt) return;
    return startServicesBelt({
      section,
      belt,
      rtl,
      reducedMotion,
      onShow: setCurrent,
    });
  }, [rtl, reducedMotion]);

  return { sectionRef, beltRef, current };
}
