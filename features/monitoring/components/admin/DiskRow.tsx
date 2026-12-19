"use client";

import { useTranslations } from "next-intl";

import type { DiskRowProps } from "../../types/Monitoring";
import { diskTone, isPartError } from "../../utils/Monitoring";
import MonitorRow from "./MonitorRow";
import PartError from "./PartError";
import StaleMarker from "./StaleMarker";
import UsageBar from "./UsageBar";

// Disk usage as the project reports it. The free space is the number to act
// on, so it goes under the bar — unless either size is missing.
export default function DiskRow({ disk }: DiskRowProps) {
  const t = useTranslations("admin.monitoring");

  if (isPartError(disk)) {
    return (
      <MonitorRow label={t("rows.disk")}>
        <PartError error={disk.error} />
      </MonitorRow>
    );
  }

  const { usedPercent, freeGb, totalGb, stale, lastCheckedAt } = disk;

  return (
    <UsageBar
      label={t("rows.disk")}
      value={usedPercent}
      toneFor={diskTone}
      marker={stale && <StaleMarker since={lastCheckedAt} />}
      detail={
        freeGb !== null && totalGb !== null
          ? t("diskGb", { free: String(freeGb), total: String(totalGb) })
          : undefined
      }
    />
  );
}
