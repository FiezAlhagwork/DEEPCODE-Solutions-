"use client";

import { useTranslations } from "next-intl";

import { cn } from "@/lib/Utils";
import type { Health, HealthDotProps } from "../../types/Monitoring";

const tones: Record<Health, string> = {
  green: "bg-success shadow-[0_0_0_3px] shadow-success/20",
  yellow: "bg-warning shadow-[0_0_0_3px] shadow-warning/20",
  red: "bg-danger shadow-[0_0_0_3px] shadow-danger/20",
};

// The card's overall state, straight from the backend's `health` — never
// recomputed from the rows here. Colour alone is not enough, so it carries
// its word for screen readers and on hover.
export default function HealthDot({ health }: HealthDotProps) {
  const t = useTranslations("admin.monitoring.health");

  return (
    <span
      role="img"
      aria-label={t(health)}
      title={t(health)}
      className={cn("size-2.5 shrink-0 rounded-full", tones[health])}
    />
  );
}
