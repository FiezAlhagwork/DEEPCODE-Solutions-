"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import HeroButton from "@/components/shared/HeroButton";
import { useEntrance } from "@/hooks/UseEntrance";
import { useShowcaseProjects } from "../hooks/UseProjects";
import { useProjectsShowcase } from "../hooks/UseProjectsShowcase";
import { largeImage, smallImage } from "../utils/Projects";
import MoreProjects from "./MoreProjects";
import styles from "./ProjectsShowcase.module.css";

/** Projects with a place on the stage; the rest are cards under it. */
const STAGE_COUNT = 6;
/** Longer than any of the entrances in ProjectsShowcase.module.css. */
const ENTRANCE_MS = 1500;

/** Our work: a stage that stays on screen while the visitor scrolls through the
 *  first projects, then the others as small cards. While loading or on an error
 *  the stage keeps its place and its full height, with a line of text in it. */
export default function ProjectsShowcase() {
  const t = useTranslations("projects");
  const { data, isError } = useShowcaseProjects(useLocale());
  const stage = data?.slice(0, STAGE_COUNT) ?? [];
  const more = data?.slice(STAGE_COUNT) ?? [];
  const { pinRef, current, goTo } = useProjectsShowcase(stage.length);
  const stageRef = useRef<HTMLDivElement>(null);
  const entrance = useEntrance("projects", stageRef, 0.3, ENTRANCE_MS);
  const on = (index: number) => (index === current ? styles.on : undefined);

  // Nothing published at all: a heading over an empty frame reads as broken.
  if (data?.length === 0) return null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={styles.work}
    >
      <div
        ref={pinRef}
        className={styles.pin}
        style={{ "--n": stage.length || STAGE_COUNT } as CSSProperties}
      >
        <div ref={stageRef} className={styles.stage} data-enter={entrance}>
          <div className={styles.in}>
            <div className={styles.txt}>
              <div className={styles.top}>
                <div className={styles.ey}>{t("badge")}</div>
                <h2 id="projects-heading" className={styles.h}>
                  {t.rich("title", { hl: (chunks) => <em>{chunks}</em> })}
                </h2>
              </div>

              <div className={styles.info}>
                {stage.map(({ slug, name, category, description }, index) => (
                  <article
                    key={slug}
                    className={`${styles.one} ${on(index) ?? ""}`}
                  >
                    <small>{category}</small>
                    <h3>{name}</h3>
                    <p>{description}</p>
                    <HeroButton href={`/projects/${slug}`} variant="primary">
                      {t("viewProject")}
                    </HeroButton>
                  </article>
                ))}
                {!data && (
                  <p role="status">{t(isError ? "loadError" : "loading")}</p>
                )}
              </div>

              <div className={styles.nav}>
                {stage.length > 0 && (
                  <b>{`${current + 1} / ${stage.length}`}</b>
                )}
                {stage.map(({ slug, name }, index) => (
                  <button
                    key={slug}
                    type="button"
                    aria-label={name}
                    aria-current={index === current}
                    onClick={() => goTo(index)}
                  />
                ))}
              </div>
            </div>

            <div className={styles.scr}>
              <div className={styles.win}>
                <div className={styles.bar}>
                  <i />
                  <i />
                  <i />
                </div>
                <div className={styles.pics}>
                  {stage.map(({ slug, name, image }, index) => (
                    <Image
                      key={slug}
                      src={largeImage(image)}
                      alt={name}
                      width={1400}
                      height={700}
                      unoptimized
                      className={on(index)}
                    />
                  ))}
                </div>
              </div>
              <div
                className={`${styles.mini} ${stage[current]?.detailImage ? "" : styles.no}`}
              >
                {stage.map(
                  ({ slug, detailImage }, index) =>
                    detailImage && (
                      <Image
                        key={slug}
                        src={smallImage(detailImage)}
                        alt=""
                        width={700}
                        height={350}
                        unoptimized
                        className={on(index)}
                      />
                    ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {more.length > 0 && <MoreProjects projects={more} />}
    </section>
  );
}
