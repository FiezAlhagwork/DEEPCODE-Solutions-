import { useEffect, useState, type RefObject } from "react";
import type { EntranceState } from "@/types/Shared";

/** What has already made its entrance. Kept outside React on purpose: it
 *  outlives moving between pages, and only a fresh load of the site clears it. */
const entered = new Set<string>();

/** For something on screen from the start: whether this is its first showing
 *  since the site was opened. */
export function useFirstShowing(name: string) {
  const [first] = useState(() => !entered.has(name));
  useEffect(() => {
    entered.add(name);
  }, [name]);
  return first;
}

/** For something further down: waits until `threshold` of the element is on
 *  screen, plays for `durationMs`, then stays done until the site is reopened. */
export function useEntrance(
  name: string,
  ref: RefObject<HTMLElement | null>,
  threshold: number,
  durationMs: number,
): EntranceState {
  const [state, setState] = useState<EntranceState>(() =>
    entered.has(name) ? "done" : "wait",
  );

  useEffect(() => {
    const element = ref.current;
    if (state !== "wait" || !element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.intersectionRatio >= threshold)) {
          entered.add(name);
          setState("play");
        }
      },
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [state, name, ref, threshold]);

  useEffect(() => {
    if (state !== "play") return;
    const timer = setTimeout(() => setState("done"), durationMs);
    return () => clearTimeout(timer);
  }, [state, durationMs]);

  return state;
}
