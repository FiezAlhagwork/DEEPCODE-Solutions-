import { api } from "@/lib/Api";
import type { MonitoredProject } from "../types/Monitoring";

/**
 * `GET /api/monitoring/overview` — `admin`/`super_admin` only. The projects
 * come back in the backend's own order and the list may grow, so nothing here
 * assumes which ones exist.
 */
export const getMonitoringOverview = async (): Promise<MonitoredProject[]> => {
  const { data } = await api.get<{
    success: boolean;
    data: MonitoredProject[];
  }>("/monitoring/overview");
  return data.data;
};
