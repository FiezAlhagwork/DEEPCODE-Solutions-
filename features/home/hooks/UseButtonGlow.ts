import { useEffect, type RefObject } from "react";

/** Moves a hero button's inner glow to the pointer and leans the button toward
 *  it. Mouse only, and off when the visitor asks for less motion. Written to
 *  the element's style directly, so following the pointer never re-renders. */
export function useButtonGlow(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const button = ref.current;
    if (
      !button ||
      !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)")
        .matches
    )
      return;

    const follow = (event: PointerEvent) => {
      const box = button.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      button.style.setProperty("--x", `${x}px`);
      button.style.setProperty("--y", `${y}px`);
      button.style.transform = `translate(${(x - box.width / 2) * 0.1}px, ${(y - box.height / 2) * 0.18}px)`;
    };
    const reset = () => {
      button.style.transform = "";
      button.style.removeProperty("--x");
      button.style.removeProperty("--y");
    };

    button.addEventListener("pointermove", follow);
    button.addEventListener("pointerleave", reset);
    return () => {
      button.removeEventListener("pointermove", follow);
      button.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [ref]);
}
