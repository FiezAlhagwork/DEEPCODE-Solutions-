"use client";

import { useRef } from "react";
import { useButtonGlow } from "@/hooks/UseButtonGlow";
import { Link } from "@/i18n/navigation";
import type { HeroButtonProps } from "@/types/Shared";
import styles from "./HeroButton.module.css";

export default function HeroButton({
  href,
  variant,
  children,
}: HeroButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  useButtonGlow(ref);

  return (
    <Link
      ref={ref}
      href={href}
      className={`${styles.bm} ${variant === "primary" ? styles.b1 : styles.b2}`}
    >
      <span className={styles.m}>
        {children}
        {variant === "primary" && (
          <span className={styles.e}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 12H4.5M11 5l-7 7 7 7" />
            </svg>
          </span>
        )}
      </span>
    </Link>
  );
}
