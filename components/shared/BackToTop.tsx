"use client";

import type { MouseEvent } from "react";
import { useTranslations } from "next-intl";
import styles from "./Footer.module.css";

// A link, so it works before the page's JavaScript does ("#top" is the top of
// any page to a browser). After that it scrolls smoothly and leaves the address
// alone.
export default function BackToTop() {
  const t = useTranslations("footer");

  function scrollToTop(event: MouseEvent) {
    event.preventDefault();
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <a href="#top" onClick={scrollToTop} className={styles.backToTop}>
      {t("backToTop")}
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20V4M5 11l7-7 7 7" />
      </svg>
    </a>
  );
}
