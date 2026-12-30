import { useEffect, useRef, useState } from "react";

/** Which project the pinned stage shows, from how far the visitor has scrolled
 *  through `pinRef`. Nothing moves by itself: there is no timer here. */
export function useProjectsShowcase(count: number) {
  const pinRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin || count === 0) return;

    const update = () => {
      const travel = pin.offsetHeight - innerHeight;
      const passed = -pin.getBoundingClientRect().top / travel;
      setCurrent(Math.floor(Math.max(0, Math.min(0.999, passed)) * count));
    };

    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [count]);

  /** Scrolls the page to the middle of a project's share of the stage. */
  const goTo = (index: number) => {
    const pin = pinRef.current;
    if (!pin) return;
    const travel = pin.offsetHeight - innerHeight;
    scrollTo({
      top:
        scrollY +
        pin.getBoundingClientRect().top +
        (travel * (index + 0.5)) / count,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return { pinRef, current, goTo };
}
