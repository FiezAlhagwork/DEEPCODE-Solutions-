import { useLocale, useTranslations } from "next-intl";

import type { Locale } from "@/i18n/routing";
import type { RelatedProjectsProps } from "@/features/projects/types/Projects";
import { toHomeProjects } from "../utils/ProjectCards";
import ProjectDeviceGrid from "./ProjectDeviceGrid";

// Rendered from the detail page, which already fetched these on the server —
// this only adds the heading and turns them into the same cards as the home
// page, so it stays a server component. Every card is the small one, whatever
// its own size is, so that three make one row; fewer than three are widened.
export default function RelatedProjects({ projects }: RelatedProjectsProps) {
  const t = useTranslations("projects.detail");
  const locale = useLocale() as Locale;

  if (projects.length === 0) return null;

  const cards = toHomeProjects(projects, locale).map((card) => ({
    ...card,
    size: "third" as const,
    keepSize: false,
  }));

  return (
    <section className="mt-16 border-t border-border/40 pt-12">
      <h2 className="mb-6 text-2xl font-semibold text-white">{t("related")}</h2>
      <ProjectDeviceGrid projects={cards} isEnd />
    </section>
  );
}
