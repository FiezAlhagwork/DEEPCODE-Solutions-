import type { AuthFieldProps } from "../types/Auth";
import styles from "./Auth.module.css";

/** A label over whatever it is for, and the error under it. The control points
 *  at the error itself, as `{id}-error`. */
export default function AuthField({
  id,
  label,
  error,
  children,
}: AuthFieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className={styles.error}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
