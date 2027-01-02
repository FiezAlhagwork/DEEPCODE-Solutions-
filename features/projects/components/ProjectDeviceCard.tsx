import type { CSSProperties } from "react";
import Image from "next/image";
import type { ProjectDeviceCardProps } from "../types/Projects";
import styles from "./ProjectDevices.module.css";

const SIZE_CLASS = {
  wide: styles.wide,
  wideReverse: `${styles.wide} ${styles.reverse}`,
  half: "",
  third: styles.third,
};

/** What `<ProjectDeviceCard>` needs on the element around it: a link on the
 *  site, a plain box in the admin panel's preview. */
export const deviceCardProps = ({
  size,
  text,
  from,
  to,
}: ProjectDeviceCardProps["project"]) => ({
  className: `${styles.card} ${SIZE_CLASS[size]} ${text === "dark" ? styles.darkText : ""}`,
  style: { "--c1": from, "--c2": to } as CSSProperties,
});

/** The inside of a project's card: its name over its site on a laptop. */
export default function ProjectDeviceCard({ project }: ProjectDeviceCardProps) {
  const { name, category, tagline, description, image } = project;

  return (
    <>
      <div className={styles.text}>
        <small>{category}</small>
        <h3>{name}</h3>
        {tagline ? (
          <p>{tagline}</p>
        ) : (
          <p className={styles.clamp}>{description}</p>
        )}
      </div>
      <div className={styles.laptop}>
        <div className={styles.screen}>
          {image && (
            <Image
              src={image}
              alt={name}
              width={1200}
              height={612}
              unoptimized
              loading="lazy"
            />
          )}
        </div>
        <div className={styles.base} />
      </div>
      <i className={styles.arrow}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 17L17 7M8 7h9v9" />
        </svg>
      </i>
    </>
  );
}
