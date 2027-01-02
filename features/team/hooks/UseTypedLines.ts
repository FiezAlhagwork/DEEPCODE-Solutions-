import { useLayoutEffect, type RefObject } from "react";

/** Whose line has been typed. Outside React on purpose: it outlives moving
 *  between pages, and only a fresh load of the site clears it. */
const typed = new Set<string>();

/** Empties the line of each person in `ref` (`data-line="waiting"`) and has it
 *  typed, once, when half of that person is on screen. Each on their own, since
 *  on a phone they don't fit together. Only ever emptied from here, so without
 *  JavaScript the lines are simply there. */
export function useTypedLines(ref: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting || !(target instanceof HTMLElement)) continue;
          typed.add(target.dataset.member ?? "");
          delete target.dataset.line;
          observer.unobserve(target);
        }
      },
      { threshold: 0.5 },
    );

    for (const person of root.querySelectorAll<HTMLElement>("[data-member]")) {
      if (typed.has(person.dataset.member ?? "")) continue;
      person.dataset.line = "waiting";
      observer.observe(person);
    }
    return () => observer.disconnect();
  }, [ref]);
}
