import type { CSSProperties } from "react";
import type { ProjectDeviceCardProps } from "../types/Projects";
import ProjectLaptop from "./ProjectLaptop";
import styles from "./ProjectDevices.module.css";

/** The main picture of a project's own page: its card's colours and laptop,
 *  without the text, which the page has around it. */
export default function ProjectCover({ project }: ProjectDeviceCardProps) {
  const { name, image, from, to } = project;

  return (
    <div
      className={styles.cover}
      style={{ "--c1": from, "--c2": to } as CSSProperties}
    >
      <ProjectLaptop image={image} alt={name} isMain />
    </div>
  );
}
