import { useLayoutEffect, type RefObject } from "react";

/** Slugs whose laptop has already opened. Outside React on purpose: it outlives
 *  moving between pages, and only a fresh load of the site clears it. */
const opened = new Set<string>();

/** Closes the laptops of the cards in `ref` (`data-lid="closed"`) and opens
 *  each one, once, when `threshold` of its card is on screen. Only ever closed from
 *  here, so without JavaScript they are simply open. `cards` is what the cards
 *  are drawn from: when it changes, they are looked up again. */
export function useLaptopLids(
  ref: RefObject<HTMLElement | null>,
  cards: unknown,
  threshold = 0.35,
) {
  // Before the browser paints, or a card already on screen would show its laptop
  // open, close it and open it again.
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting || !(target instanceof HTMLElement)) continue;
          opened.add(target.dataset.project ?? "");
          delete target.dataset.lid;
          observer.unobserve(target);
        }
      },
      { threshold },
    );

    for (const card of root.querySelectorAll<HTMLElement>("[data-project]")) {
      if (opened.has(card.dataset.project ?? "")) continue;
      card.dataset.lid = "closed";
      observer.observe(card);
    }
    return () => observer.disconnect();
  }, [ref, cards, threshold]);
}
