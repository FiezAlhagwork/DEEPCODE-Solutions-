import { useEffect, type RefObject } from "react";

/** Above this the page is at its top, and the header has nothing behind it. */
const TOP = 60;
/** Less than this is a trembling finger, not a change of direction. */
const STEP = 4;

/** Takes the header away as the visitor scrolls down and brings it back, over a
 *  veil, as soon as they scroll up. Written to the element directly
 *  (`data-hidden`, `data-veil`), so scrolling never re-renders. */
export function useHeaderMotion(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const header = ref.current;
    if (!header) return;

    // Within the page's ends: a phone's bounce past them is not a scroll up.
    const position = () =>
      Math.max(
        0,
        Math.min(
          window.scrollY,
          document.documentElement.scrollHeight - window.innerHeight,
        ),
      );
    const show = (y: number) => {
      header.toggleAttribute("data-hidden", false);
      header.toggleAttribute("data-veil", y >= TOP);
    };
    // Being moved through with the keyboard, or with a menu of its own open. A
    // link pressed with the mouse keeps the focus too, but doesn't count.
    const inUse = () =>
      header.querySelector(':focus-visible, [aria-expanded="true"]') !== null;

    let last = position();
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = position();
      const moved = y - last;
      if (y < TOP || moved < -STEP) show(y);
      else if (moved > STEP) {
        if (inUse()) show(y);
        else header.toggleAttribute("data-hidden", true);
      }
      if (Math.abs(moved) > STEP) last = y;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    const onFocus = () => {
      if (inUse()) show(position());
    };

    show(last);
    window.addEventListener("scroll", onScroll, { passive: true });
    header.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      header.removeEventListener("focusin", onFocus);
    };
  }, [ref]);
}
