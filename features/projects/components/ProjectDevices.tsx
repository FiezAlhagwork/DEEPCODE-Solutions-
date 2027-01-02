"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useProjectCards } from "../hooks/UseProjects";
import ProjectDeviceGrid from "./ProjectDeviceGrid";
import styles from "./ProjectDevices.module.css";

/** Cards on show; the button leads to the page with all of them. */
const FIRST_COUNT = 6;

/** Our work: the first projects, each a coloured card with its site on a
 *  laptop, the whole card a link to the project's own page. */
export default function ProjectDevices() {
  const t = useTranslations("projects");
  const { data, isError } = useProjectCards(useLocale());

  // Nothing published at all: a heading over nothing reads as broken.
  if (data?.length === 0) return null;

  const first = data?.slice(0, FIRST_COUNT) ?? [];
  const restCount = (data?.length ?? 0) - first.length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={styles.section}
    >
      <header className={styles.head}>
        <small>{t("badge")}</small>
        <h2 id="projects-heading">
          {t.rich("title", { hl: (chunks) => <em>{chunks}</em> })}
        </h2>
      </header>

      {!data && (
        <p role="status" className={styles.status}>
          {t(isError ? "loadError" : "loading")}
        </p>
      )}

      {first.length > 0 && (
        <ProjectDeviceGrid projects={first} isEnd={restCount === 0} />
      )}

      {restCount > 0 && (
        <Link href="/projects" className={styles.more}>
          <span>
            {t("showMore")}
            <b>{`+${restCount}`}</b>
          </span>
        </Link>
      )}
    </section>
  );
}
