"use client";

import { useFormatter, useTranslations } from "next-intl";

import Badge from "@/components/kit/Badge";
import { Panel } from "@/components/kit/Panel";
import type { ProjectHealthCardProps } from "../../types/Monitoring";
import { isPartError, notAfter } from "../../utils/Monitoring";
import CheckRow from "./CheckRow";
import DiskRow from "./DiskRow";
import HealthDot from "./HealthDot";
import MonitorRow from "./MonitorRow";
import PartError from "./PartError";
import StaleMarker from "./StaleMarker";
import UsageBar from "./UsageBar";

// One hosted project. A part that is `null` (no API, no disk reading) is not a
// failure — the project simply doesn't have it — so its row is left out
// entirely rather than shown as empty.
export default function ProjectHealthCard({ project, now }: ProjectHealthCardProps) {
  const t = useTranslations("admin.monitoring");
  const format = useFormatter();
  const { server } = project;

  return (
    <Panel flush className="flex flex-col">
      <div className="flex items-center gap-2.5 border-b border-hairline px-5 py-4">
        <HealthDot health={project.health} />
        <h2 className="truncate text-sm font-semibold text-ink">
          {project.name}
        </h2>
      </div>

      <div className="flex flex-1 flex-col divide-y divide-hairline px-5">
        <MonitorRow label={t("rows.server")}>
          {isPartError(server) ? (
            <PartError error={server.error} />
          ) : (
            <>
              {server.stale && <StaleMarker since={server.lastSuccessAt} />}
              <Badge tone={server.status === "running" ? "success" : "danger"} dot>
                {server.status === "running"
                  ? t("status.running")
                  : t("status.stopped")}
              </Badge>
            </>
          )}
        </MonitorRow>

        {project.serverPing && (
          <CheckRow label={t("rows.ping")} part={project.serverPing} />
        )}

        {!isPartError(server) && (
          <>
            <UsageBar label={t("rows.cpu")} value={server.cpu} />
            <UsageBar
              label={t("rows.ram")}
              value={server.ram}
              detail={t("ramGb", {
                used: String(server.ramUsedGb),
                total: String(server.ramTotalGb),
              })}
            />
          </>
        )}

        {/* Outside the server check: the project reports its own disk, so the
            row has to survive HardBrain being unreachable. */}
        {project.disk && <DiskRow disk={project.disk} />}

        {project.api && <CheckRow label={t("rows.api")} part={project.api} />}
        {project.worker && (
          <CheckRow label={t("rows.worker")} part={project.worker} compact />
        )}
        <CheckRow label={t("rows.web")} part={project.web} />
      </div>

      <p className="border-t border-hairline px-5 py-3 text-xs text-ink-faint">
        {project.updatedAt
          ? t("updatedAgo", {
              time: format.relativeTime(notAfter(project.updatedAt, now), now),
            })
          : t("noDataYet")}
      </p>
    </Panel>
  );
}
