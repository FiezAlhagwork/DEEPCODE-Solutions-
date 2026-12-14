"use client";

import { Activity, TriangleAlert } from "lucide-react";
import { useNow, useTranslations } from "next-intl";

import EmptyState from "@/components/kit/EmptyState";
import { Panel } from "@/components/kit/Panel";
import { ApiError } from "@/lib/Api";
import { useMonitoringOverview } from "../../hooks/UseMonitoring";
import { sortByHealth } from "../../utils/Monitoring";
import ProjectHealthCard from "./ProjectHealthCard";

/** Enough to fill a row while it loads, without pretending to know the count. */
const SKELETON_CARDS = 3;

/** "Updated 20 seconds ago" needs a clock that moves faster than the 30s poll. */
const CLOCK_TICK_MS = 10_000;

const GRID = "grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3";

// The monitoring page: one card per project the backend watches, worst first.
// The list is whatever the API returns — nothing here knows which projects
// exist, so a fourth one appears without a frontend change.
export default function MonitoringBoard() {
  const t = useTranslations("admin.monitoring");
  const tCommon = useTranslations("admin.common");
  const now = useNow({ updateInterval: CLOCK_TICK_MS });
  const { data, error, isPending, isError } = useMonitoringOverview();

  if (isPending) {
    return (
      <div className={GRID} aria-busy>
        <span className="sr-only">{tCommon("loading")}</span>
        {Array.from({ length: SKELETON_CARDS }, (_, index) => (
          <div
            key={index}
            className="h-112 animate-pulse rounded-xl border border-hairline bg-surface-2"
          />
        ))}
      </div>
    );
  }

  // Only reached on a first load that failed — a failed *refresh* still has
  // the previous data and falls through to the board below.
  if (!data) {
    return (
      <Panel>
        <EmptyState
          icon={Activity}
          title={t("loadError", {
            message:
              error instanceof ApiError ? error.message : tCommon("noResults"),
          })}
        />
      </Panel>
    );
  }

  if (data.length === 0) {
    return (
      <Panel>
        <EmptyState icon={Activity} title={t("empty")} />
      </Panel>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {isError && (
        <p
          role="status"
          className="flex items-center gap-2 self-start rounded-lg border border-warning/25 bg-warning/10 px-3 py-2 text-xs text-warning"
        >
          <TriangleAlert className="size-3.5 shrink-0" aria-hidden />
          {t("refreshFailed")}
        </p>
      )}

      <div className={GRID}>
        {sortByHealth(data).map((project) => (
          <ProjectHealthCard key={project.key} project={project} now={now} />
        ))}
      </div>
    </div>
  );
}
