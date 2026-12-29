"use client";

import { useFirstShowing } from "@/hooks/UseEntrance";
import type { ChildrenProps } from "@/types/Shared";
import styles from "./Hero.module.css";

/** Brings the hero's text in, line by line, when the site is opened. Plain CSS
 *  from the server's markup, so it doesn't wait for any script. */
export default function HeroIntro({ children }: ChildrenProps) {
  const first = useFirstShowing("hero");
  return (
    <div className={first ? `contents ${styles.intro}` : "contents"}>
      {children}
    </div>
  );
}
