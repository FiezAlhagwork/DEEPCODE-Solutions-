"use client";

import { History } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";

import Tooltip from "@/components/kit/Tooltip";
import type { StaleMarkerProps } from "../../types/Monitoring";

// "These numbers are the last good ones" — shown beside the value it qualifies,
// never instead of it.
export default function StaleMarker({ since }: StaleMarkerProps) {
  const t = useTranslations("admin.monitoring.status");
  const format = useFormatter();
  const label = since
    ? t("staleSince", {
        time: format.dateTime(new Date(since), {
          hour: "2-digit",
          minute: "2-digit",
        }),
      })
    : t("stale");

  return (
    <Tooltip label={label} side="start">
      <span
        tabIndex={0}
        aria-label={label}
        className="inline-flex items-center gap-1 rounded text-xs text-warning outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
      >
        <History className="size-3" aria-hidden />
        {t("stale")}
      </span>
    </Tooltip>
  );
}
