import type { PendingScreenProps } from "@/types/Shared";
import styles from "./Auth.module.css";

/** A step that is only waiting for something. */
export default function AuthPending({ message }: PendingScreenProps) {
  return (
    <div role="status" className={styles.pending}>
      <span aria-hidden className={styles.spinner} />
      {message}
    </div>
  );
}
