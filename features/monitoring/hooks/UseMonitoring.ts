import { useQuery } from "@tanstack/react-query";

import { monitoringKeys } from "../QueryKeys";
import { getMonitoringOverview } from "../services/Monitoring";

/**
 * The backend checks the sites every 60s and caches HardBrain for 30s, so
 * polling any faster than this gains nothing.
 */
const POLL_MS = 30_000;

/**
 * Polls the overview. Three behaviours come from TanStack Query rather than
 * from code here, and each one is load-bearing:
 *
 * - `refetchIntervalInBackground` is left at its default `false`, so polling
 *   stops while the tab is hidden.
 * - `refetchOnWindowFocus` is turned back on (the app-wide default is off) —
 *   TanStack's focus manager listens to `visibilitychange`, so coming back to
 *   the tab refreshes at once. `staleTime` sits just under the interval so
 *   that refresh is not skipped as "still fresh".
 * - A failed refetch keeps the last `data` and only sets `isError`, which is
 *   exactly "keep the last numbers on screen and say the refresh failed".
 */
export const useMonitoringOverview = () =>
  useQuery({
    queryKey: monitoringKeys.overview(),
    queryFn: getMonitoringOverview,
    refetchInterval: POLL_MS,
    refetchOnWindowFocus: true,
    staleTime: POLL_MS - 5_000,
  });
