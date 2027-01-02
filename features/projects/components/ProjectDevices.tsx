"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useLaptopLids } from "../hooks/UseLaptopLids";
import { useHomeProjects } from "../hooks/UseProjects";
import type { HomeProject } from "../types/Projects";
import { fillRows } from "../utils/ProjectCards";
import ProjectDeviceCard, { deviceCardProps } from "./ProjectDeviceCard";
import styles from "./ProjectDevices.module.css";

/** Cards on show from the start; the button opens the rest in place. */
const FIRST_COUNT = 6;

const renderCard = (project: HomeProject) => (
  <Link
    key={project.slug}
    href={`/projects/${project.slug}`}
    data-project={project.slug}
    {...deviceCardProps(project)}
  >
    <ProjectDeviceCard project={project} />
  </Link>
);

/** Our work: every published project as a coloured card with its site on a
 *  laptop, the whole card a link to the project's own page. */
export default function ProjectDevices() {
  const t = useTranslations("projects");
  const { data, isError } = useHomeProjects(useLocale());
  const [isOpen, setIsOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const restRef = useRef<HTMLDivElement>(null);
  useLaptopLids(sectionRef, data);

  // The button is gone once pressed, so the focus moves on to what it opened.
  useEffect(() => {
    if (isOpen) {
      restRef.current?.querySelector("a")?.focus({ preventScroll: true });
    }
  }, [isOpen]);

  // Nothing published at all: a heading over nothing reads as broken.
  if (data?.length === 0) return null;

  const first = data?.slice(0, FIRST_COUNT) ?? [];
  const rest = data?.slice(FIRST_COUNT) ?? [];

  return (
    <section
      ref={sectionRef}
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
        <div className={styles.grid}>
          {fillRows(first, rest.length === 0).map(renderCard)}
        </div>
      )}

      {rest.length > 0 && (
        <>
          {/* Hidden, not left out: the links are in the page from the start. */}
          <div ref={restRef} className={styles.grid} hidden={!isOpen}>
            {fillRows(rest, true).map(renderCard)}
          </div>
          {!isOpen && (
            <button
              type="button"
              className={styles.more}
              onClick={() => setIsOpen(true)}
            >
              <span>
                {t("showMore")}
                <b>{`+${rest.length}`}</b>
              </span>
            </button>
          )}
        </>
      )}
    </section>
  );
}
