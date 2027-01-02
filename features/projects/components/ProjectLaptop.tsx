import Image from "next/image";
import type { ProjectLaptopProps } from "../types/Projects";
import styles from "./ProjectDevices.module.css";

/** A project's site on a laptop's screen. `isMain`: it is the page's main
 *  picture, so it loads first. */
export default function ProjectLaptop({
  image,
  alt,
  isMain = false,
}: ProjectLaptopProps) {
  return (
    <div className={styles.laptop}>
      <div className={styles.screen}>
        {image && (
          <Image
            src={image}
            alt={alt}
            width={1200}
            height={612}
            unoptimized
            loading={isMain ? "eager" : "lazy"}
            fetchPriority={isMain ? "high" : undefined}
          />
        )}
      </div>
      <div className={styles.base} />
    </div>
  );
}
