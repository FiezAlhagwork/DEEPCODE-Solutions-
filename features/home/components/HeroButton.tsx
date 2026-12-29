"use client";

import { useRef } from "react";
import { Link } from "@/i18n/navigation";
import { useButtonGlow } from "../hooks/UseButtonGlow";
import type { HeroButtonProps } from "../types/Home";
import styles from "./Hero.module.css";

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
      <span className={styles.m}>{children}</span>
    </Link>
  );
}
