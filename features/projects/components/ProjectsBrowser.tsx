"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { useLocale, useTranslations } from "next-intl";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useProjectCards } from "@/features/projects/hooks/UseProjects";
import type { Locale } from "@/i18n/routing";
import ProjectDeviceGrid from "./ProjectDeviceGrid";
import styles from "./ProjectDevices.module.css";

/** The value of the "all" tab. Empty would collide with a real category id. */
const ALL = "all";

/** Lower than on the home page: the first card is already half on screen when
 *  the page opens, and has to show its laptop without a scroll. */
const LID_THRESHOLD = 0.15;

const PLACEHOLDER_COLORS = {
  "--c1": "#ffffff0d",
  "--c2": "#ffffff0d",
} as CSSProperties;

// The projects archive: the home page's cards, all of them, under category
// tabs. It holds every published project (the same query as the home page, so
// coming from there shows them at once), which is why a tab can simply filter
// what is here instead of asking the API again. The tabs come from the projects
// too, so there is never one that opens on nothing.
export default function ProjectsBrowser() {
  const t = useTranslations("projects");
  const locale = useLocale() as Locale;
  const [category, setCategory] = useState(ALL);

  const { data, isError } = useProjectCards(locale);
  const categories = useMemo(
    () => new Map(data?.map((item) => [item.categoryId, item.category])),
    [data],
  );
  // The open tab's last project may be gone after a refetch.
  const active = categories.has(category) ? category : ALL;
  const projects = useMemo(
    () =>
      data?.filter(
        ({ categoryId }) => active === ALL || categoryId === active,
      ),
    [data, active],
  );

  return (
    <>
      {categories.size > 0 && (
        <Tabs
          value={active}
          onValueChange={setCategory}
          // The strip scrolls on its own when there are more categories than
          // fit; the page itself must never scroll sideways. `overflow-y-hidden`
          // because `overflow-x-auto` alone turns the other axis to `auto` too,
          // which can draw a stray vertical scrollbar. The horizontal one stays
          // on purpose: it is the only hint that more categories exist.
          className="mb-10 w-full overflow-x-auto overflow-y-hidden pb-1"
        >
          <TabsList className="mx-auto w-fit">
            <TabsTrigger value={ALL}>{t("allCategories")}</TabsTrigger>
            {Array.from(categories, ([id, name]) => (
              <TabsTrigger key={id} value={id}>
                {name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}

      {projects ? (
        projects.length > 0 ? (
          <ProjectDeviceGrid
            projects={projects}
            isEnd
            lidThreshold={LID_THRESHOLD}
          />
        ) : (
          <p className="text-center text-sm text-muted-foreground">
            {t("empty")}
          </p>
        )
      ) : isError ? (
        <p className="text-center text-sm text-muted-foreground">
          {t("loadError")}
        </p>
      ) : (
        <div className={styles.grid} style={PLACEHOLDER_COLORS} aria-busy>
          <span className="sr-only">{t("loading")}</span>
          {[styles.wide, "", ""].map((size, index) => (
            <div
              key={index}
              className={`${styles.card} ${size} min-h-72 animate-pulse`}
            />
          ))}
        </div>
      )}
    </>
  );
}
