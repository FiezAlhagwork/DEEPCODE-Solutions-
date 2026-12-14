"use client";

import { CircleDashed, CircleHelp } from "lucide-react";
import { useTranslations } from "next-intl";

import Badge from "@/components/kit/Badge";
import Tooltip from "@/components/kit/Tooltip";
import type { PartErrorProps } from "../../types/Monitoring";
import { errorBucket } from "../../utils/Monitoring";

// The marker for a part the backend could not get. It sits on its own row
// only — one missing reading never colours the whole card. Two buckets are
// enough to read at a glance; the exact code is in the tooltip for whoever
// has to chase it.
export default function PartError({ error }: PartErrorProps) {
  const t = useTranslations("admin.monitoring.errors");
  const bucket = errorBucket(error);
  const Icon = bucket === "noData" ? CircleDashed : CircleHelp;

  return (
    <Tooltip label={error} side="start">
      <span
        tabIndex={0}
        aria-label={`${t(bucket)} (${error})`}
        className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
      >
        <Badge tone="neutral">
          <Icon className="size-3" aria-hidden />
          {t(bucket)}
        </Badge>
      </span>
    </Tooltip>
  );
}
