import { useEffect, type RefObject } from "react";
import { MOBILE_QUERY } from "./UseMobile";

/** Above this the page is at its top, and the header has nothing behind it. */
const TOP = 60;
/** Less than this is a trembling finger, not a change of direction. */
const STEP = 4;

/** Puts a veil behind the header once the page is scrolled. On a wide screen the
 *  header always stays, so the light under the current section is always seen; on
 *  a phone, which has no such light, it goes on scrolling down and comes back on
 *  scrolling up. Written to the element directly (`data-hidden`, `data-veil`), so
 *  scrolling never re-renders. */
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

    const phone = window.matchMedia(MOBILE_QUERY);
    const onWidth = () => show(position());

    let last = position();
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = position();
      const moved = y - last;
      if (y < TOP || moved < -STEP) show(y);
      else if (moved > STEP) {
        if (!phone.matches || inUse()) show(y);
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
    phone.addEventListener("change", onWidth);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      header.removeEventListener("focusin", onFocus);
      phone.removeEventListener("change", onWidth);
    };
  }, [ref]);
}
