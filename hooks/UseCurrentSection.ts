import { useEffect, useState } from "react";
import { siteNavLinks } from "@/constants/Site";
import { usePathname } from "@/i18n/navigation";

/** The `id` of the home page's section the visitor is in, out of the ones in the
 *  menu; `null` in the hero or the footer. The projects' pages count as the
 *  projects section, and the other pages as none. */
export function useCurrentSection(): string | null {
  const pathname = usePathname();
  const home = pathname === "/";
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    if (!home) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      // The section is the one under a line a little above the middle.
      const line = window.innerHeight * 0.45;
      const current = siteNavLinks.find((link) => {
        const box = document
          .getElementById(link.section)
          ?.getBoundingClientRect();
        return box && box.top < line && box.bottom > line;
      });
      setSection(current?.section ?? null);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    // Also runs once at the start, and when a section's data arrives and moves
    // the ones after it.
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [home]);

  if (home) return section;
  return pathname.startsWith("/projects") ? "projects" : null;
}
