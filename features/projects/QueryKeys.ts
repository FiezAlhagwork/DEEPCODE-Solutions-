import type { Locale } from "@/i18n/routing";
import type { ProjectsQueryParams } from "./types/Projects";

export const projectKeys = {
  all: ["projects"] as const,
  list: (params?: ProjectsQueryParams) => ["projects", "list", params] as const,
  /** The projects as cards: their own shape, in one language. */
  cards: (locale: Locale) => ["projects", "cards", locale] as const,
  detail: (id: string) => ["projects", "detail", id] as const,
};
