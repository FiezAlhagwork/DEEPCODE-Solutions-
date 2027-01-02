"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { siteNavLinks } from "@/constants/Site";
import { Link } from "@/i18n/navigation";
import type { NavbarLinksProps } from "@/types/Shared";
import styles from "./Navbar.module.css";

// The header's links on a computer, and the line of light under the section the
// visitor is in. It slides to a word the mouse is over, and back.
export default function NavbarLinks({ current }: NavbarLinksProps) {
  const t = useTranslations("nav");
  const navRef = useRef<HTMLElement>(null);
  const lightRef = useRef<HTMLSpanElement>(null);
  // Where the light goes out, so it comes back on from there. Before it has
  // been anywhere, under the first word.
  const lastRef = useRef(siteNavLinks[0].section);
  const [pointed, setPointed] = useState<string | null>(null);
  const lit = pointed ?? current;

  useEffect(() => {
    const nav = navRef.current;
    const light = lightRef.current;
    if (!nav || !light) return;
    if (lit) lastRef.current = lit;

    const place = () => {
      const link = nav.querySelector<HTMLElement>(
        `[data-section="${lastRef.current}"]`,
      );
      if (!link) return;
      light.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth / 100})`;
      light.style.opacity = lit ? "1" : "0";
    };

    place();
    // The words change width with the window, the language and the font.
    const observer = new ResizeObserver(place);
    observer.observe(nav);
    for (const link of nav.querySelectorAll("a")) observer.observe(link);
    return () => observer.disconnect();
  }, [lit]);

  return (
    <nav ref={navRef} aria-label={t("menuLabel")} className={styles.links}>
      {siteNavLinks.map(({ key, section }) => (
        <Link
          key={key}
          href={`/#${section}`}
          data-section={section}
          aria-current={section === current ? "true" : undefined}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setPointed(section);
          }}
          onPointerLeave={() => setPointed(null)}
        >
          {t(key)}
        </Link>
      ))}
      <span ref={lightRef} aria-hidden className={styles.light} />
    </nav>
  );
}
