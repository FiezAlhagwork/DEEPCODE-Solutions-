import type { AuthHeadingProps } from "../types/Auth";
import styles from "./Auth.module.css";

export default function AuthHeading({ title, subtitle }: AuthHeadingProps) {
  return (
    <>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.subtitle}>{subtitle}</p>
    </>
  );
}
