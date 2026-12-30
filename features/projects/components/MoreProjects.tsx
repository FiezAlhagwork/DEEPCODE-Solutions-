import { Fragment } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { MoreProjectsProps } from "../types/Projects";
import { smallImage } from "../utils/Projects";
import styles from "./ProjectsShowcase.module.css";

/** The projects that aren't on the stage: small, still, one click away. */
export default function MoreProjects({ projects }: MoreProjectsProps) {
  const t = useTranslations("projects");

  return (
    <div className={styles.more}>
      <h3>{t("more")}</h3>
      <div className={styles.gr}>
        {projects.map(({ slug, name, category, description, image }) => (
          <Fragment key={slug}>
            <Link href={`/projects/${slug}`} className={styles.c}>
              <Image
                src={smallImage(image)}
                alt=""
                width={700}
                height={350}
                unoptimized
              />
              <span>
                {name}
                <small>{category}</small>
              </span>
            </Link>
            {/* Not on the card, but there for search engines and screen
                readers. Out of the flow, so it takes no place in the grid. */}
            <p className="sr-only">{description}</p>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
