"use client";

import { useRef } from "react";
import { Link } from "@/i18n/navigation";
import { useLaptopLids } from "../hooks/UseLaptopLids";
import type { ProjectDeviceGridProps } from "../types/Projects";
import { fillRows } from "../utils/ProjectCards";
import ProjectDeviceCard, { deviceCardProps } from "./ProjectDeviceCard";
import styles from "./ProjectDevices.module.css";

/** The coloured cards, each one link to the project's own page. `isEnd`: no
 *  more projects follow, so the last row may end early. */
export default function ProjectDeviceGrid({
  projects,
  isEnd,
  lidThreshold,
}: ProjectDeviceGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  useLaptopLids(ref, projects, lidThreshold);

  return (
    <div ref={ref} className={styles.grid}>
      {fillRows(projects, isEnd).map((project) => (
        <Link
          key={project.slug}
          href={`/projects/${project.slug}`}
          data-project={project.slug}
          {...deviceCardProps(project)}
        >
          <ProjectDeviceCard project={project} />
        </Link>
      ))}
    </div>
  );
}
