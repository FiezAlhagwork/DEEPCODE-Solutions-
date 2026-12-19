import type {
  CheckPart,
  DiskPart,
  ErrorBucket,
  ErrorPart,
  Health,
  MonitoredProject,
  ServerPart,
  UsageTone,
} from "../types/Monitoring";

export const isPartError = (
  part: CheckPart | ServerPart | DiskPart,
): part is ErrorPart => "error" in part;

/** Codes that mean "nothing to show yet" rather than "the check failed". */
const NO_DATA_CODES = new Set(["no_data", "not_reported"]);

export const errorBucket = (code: string): ErrorBucket =>
  NO_DATA_CODES.has(code) ? "noData" : "unchecked";

/** Green below 70%, yellow from 70 to 90%, red above 90%. */
export const usageTone = (percent: number): UsageTone => {
  if (percent > 90) return "danger";
  if (percent >= 70) return "warning";
  return "success";
};

/**
 * Disk has its own limits: it fills slowly and doesn't come back down by
 * itself. Green below 80%, yellow from 80%, red from 90%.
 */
export const diskTone = (percent: number): UsageTone => {
  if (percent >= 90) return "danger";
  if (percent >= 80) return "warning";
  return "success";
};

const HEALTH_ORDER: Record<Health, number> = { red: 0, yellow: 1, green: 2 };

/** Red first, then yellow, then green; the backend's order within each. */
export const sortByHealth = (projects: MonitoredProject[]) =>
  [...projects].sort(
    (a, b) => HEALTH_ORDER[a.health] - HEALTH_ORDER[b.health],
  );

/**
 * `updatedAt` comes from the server's clock. A few seconds of skew would make
 * "updated in 3 seconds" appear, so a time ahead of `now` is read as `now`.
 */
export const notAfter = (iso: string, now: Date) =>
  new Date(Math.min(Date.parse(iso), now.getTime()));
