import type { ReactNode } from "react";

import type { BadgeTone } from "@/types/Kit";

/**
 * The shape of `GET /api/monitoring/overview` — one entry per hosted project
 * the backend watches. The backend does every check itself (HardBrain for the
 * server, its own HTTP checker for the rest), so this is the only thing the
 * frontend ever reads; it never calls a monitored site directly.
 *
 * The project type is `MonitoredProject`, not `Project`: `Project` is already
 * the portfolio record in `features/projects/`.
 */

/** Computed by the backend — rendered as is, never recomputed here. */
export type Health = "green" | "yellow" | "red";

/**
 * A part the backend could not get. The value is a code (`no_data`,
 * `not_reported`, `unauthorized`, `timeout`, …) — see `errorBucket()`.
 */
export type ErrorPart = { error: string };

export type ServerStats = {
  /** `"running"`, `"stopped"`, … — only `"running"` counts as running. */
  status: string;
  online: boolean;
  /** Percent; `null` when HardBrain did not report it. */
  cpu: number | null;
  ram: number | null;
  ramUsedGb: number;
  ramTotalGb: number;
  /** The last known value — the latest fetch failed. */
  stale: boolean;
  lastSuccessAt?: string;
};

export type ServerPart = ErrorPart | ServerStats;

export type CheckResult = {
  up: boolean;
  /** Failed once, still counted as up until the next check confirms it. */
  pending?: true;
  ms: number | null;
  /**
   * Why it is down — a short reason (`"HTTP 502"`, `"queue fail"`) or a whole
   * sentence, possibly Arabic, of up to 200 characters.
   */
  msg: string;
  stale: boolean;
  lastCheckedAt?: string;
  /** Percent, two decimals; `null` while there is no history yet. */
  uptime24h: number | null;
};

export type CheckPart = ErrorPart | CheckResult;

/** Reported by the project itself, not by HardBrain. */
export type DiskStats = {
  usedPercent: number;
  freeGb: number | null;
  totalGb: number | null;
  stale: boolean;
  /** Only sent when `stale`. */
  lastCheckedAt?: string;
};

export type DiskPart = ErrorPart | DiskStats;

export type MonitoredProject = {
  key: string;
  name: string;
  health: Health;
  server: ServerPart;
  /** `null` = the server is not pinged, so the row is not rendered. */
  serverPing: CheckPart | null;
  /** `null` = the project does not report its disk, so the row is not rendered. */
  disk: DiskPart | null;
  /** `null` = the project has no API, so the row is not rendered. */
  api: CheckPart | null;
  /** `null` = the project has no worker, so the row is not rendered. */
  worker: CheckPart | null;
  web: CheckPart;
  /** `null` = no data yet. */
  updatedAt: string | null;
};

/** The UI groups the error codes into two — the raw code goes in a tooltip. */
export type ErrorBucket = "noData" | "unchecked";

export type UsageTone = Extract<BadgeTone, "success" | "warning" | "danger">;

// --- Component props -------------------------------------------------------

export type ProjectHealthCardProps = {
  project: MonitoredProject;
  /** One clock for the whole board, so every "updated … ago" ticks together. */
  now: Date;
};

export type MonitorRowProps = {
  label: string;
  /** The value cluster at the row's end — a badge, a marker. */
  children: ReactNode;
  /** A smaller line under the row: response time, uptime, the reason it is down. */
  meta?: ReactNode;
};

export type StaleMarkerProps = {
  /** When the shown value was last good — goes in the tooltip. */
  since?: string;
};

export type CheckRowProps = {
  label: string;
  part: CheckPart;
  /** The worker row shows up/down only — no response time or uptime. */
  compact?: boolean;
};

export type PartErrorProps = {
  error: string;
};

export type UsageBarProps = {
  label: string;
  /** Percent; `null` renders a dash rather than an empty bar. */
  value: number | null;
  /** A line under the bar, e.g. `4.9 / 12 GB`. */
  detail?: string;
  /** Which colour a percentage gets. Defaults to the CPU/RAM limits. */
  toneFor?: (percent: number) => UsageTone;
  /** Sits beside the percentage — the "old data" marker. */
  marker?: ReactNode;
};

export type DiskRowProps = {
  disk: DiskPart;
};

export type HealthDotProps = {
  health: Health;
};
