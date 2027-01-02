import { useEffect } from "react";

/** How long a section is held in place after its link is pressed. */
const HOLD_MS = 8000;

/** Any of these means the visitor has moved on, and the page is theirs again. */
const MOVES = ["wheel", "touchmove", "pointerdown", "keydown"] as const;

/** Makes links to a section ("/#contact") land on it, every time.
 *
 *  Next's `Link` only scrolls when the address changes, so a second press
 *  cancels the browser's own jump and then does nothing: that one is done here.
 *  And sections above the one asked for change height as their data arrives (or
 *  fails to), which carried a visitor coming from another page past it, so it is
 *  brought back until the page settles or the visitor moves. */
export function useHashLinks() {
  useEffect(() => {
    let release = () => {};

    const hold = (id: string) => {
      release();
      const observer = new ResizeObserver(() =>
        document.getElementById(id)?.scrollIntoView(),
      );
      const timer = window.setTimeout(() => release(), HOLD_MS);
      const stop = () => release();
      release = () => {
        observer.disconnect();
        window.clearTimeout(timer);
        MOVES.forEach((move) => window.removeEventListener(move, stop));
        release = () => {};
      };
      MOVES.forEach((move) =>
        window.addEventListener(move, stop, { passive: true }),
      );
      observer.observe(document.body);
    };

    const onClick = (event: MouseEvent) => {
      // `Link` cancels exactly the presses it handles itself; a press that
      // opens a new tab, or a plain `<a>`, still belongs to the browser.
      if (!event.defaultPrevented || !(event.target instanceof Element)) return;

      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      // "#top" is the footer's own, and no section has that name.
      if (!link?.hash || link.hash === "#top") return;

      const id = decodeURIComponent(link.hash.slice(1));
      if (link.href === window.location.href)
        document.getElementById(id)?.scrollIntoView();
      hold(id);
    };

    document.addEventListener("click", onClick);
    return () => {
      release();
      document.removeEventListener("click", onClick);
    };
  }, []);
}
