"use client";

import { useTranslations } from "next-intl";

import Badge from "@/components/kit/Badge";
import type { CheckRowProps } from "../../types/Monitoring";
import { isPartError } from "../../utils/Monitoring";
import MonitorRow from "./MonitorRow";
import PartError from "./PartError";
import StaleMarker from "./StaleMarker";

// One HTTP check — ping, API, worker or the site itself. `pending` is still
// "up": it failed once and the backend waits for a second failure before
// calling it down, so the row says so without turning red early.
export default function CheckRow({ label, part, compact = false }: CheckRowProps) {
  const t = useTranslations("admin.monitoring");

  if (isPartError(part)) {
    return (
      <MonitorRow label={label}>
        <PartError error={part.error} />
      </MonitorRow>
    );
  }

  const meta = [
    !part.up && part.msg && (
      // `auto`, since the reason may be an Arabic sentence or an English code.
      <span key="msg" dir="auto" className="min-w-0 break-words text-danger">
        {part.msg}
      </span>
    ),
    !compact && part.ms !== null && (
      <span key="ms" dir="ltr" className="tabular-nums">
        {t("ms", { value: String(part.ms) })}
      </span>
    ),
    !compact && part.uptime24h !== null && (
      <span key="uptime" className="tabular-nums">
        {t.rich("uptime", {
          value: String(part.uptime24h),
          n: (chunks) => <span dir="ltr">{chunks}</span>,
        })}
      </span>
    ),
  ].filter(Boolean);

  return (
    <MonitorRow label={label} meta={meta.length > 0 ? meta : undefined}>
      {part.stale && <StaleMarker since={part.lastCheckedAt} />}
      {part.pending && (
        <span className="text-xs text-warning">{t("status.checking")}</span>
      )}
      <Badge tone={part.up ? "success" : "danger"} dot>
        {part.up ? t("status.up") : t("status.down")}
      </Badge>
    </MonitorRow>
  );
}
