import type { AuthButtonProps } from "../types/Auth";
import styles from "./Auth.module.css";

/** The one main button of a step. `loading` also stops it being pressed. */
export default function AuthButton({
  loading = false,
  type = "submit",
  onClick,
  children,
}: AuthButtonProps) {
  return (
    <button
      type={type}
      disabled={loading}
      aria-busy={loading || undefined}
      onClick={onClick}
      className={styles.button}
    >
      <span className={styles.inside}>
        {children}
        <span aria-hidden className={styles.arrow}>
          {loading ? (
            <span className={styles.spinner} />
          ) : (
            <svg viewBox="0 0 24 24" className={styles.pointer}>
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          )}
        </span>
      </span>
    </button>
  );
}
