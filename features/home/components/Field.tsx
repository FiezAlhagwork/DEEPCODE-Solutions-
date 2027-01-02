import type { FieldProps } from "@/features/home/types/Home";
import styles from "./Contact.module.css";

// The public contact form's label + control + message trio. The hint and the
// error share one slot and swap, with ids the control points at through
// `aria-describedby` (`<htmlFor>-hint` / `<htmlFor>-error`). The hint only
// shows while the field is being filled in.
export default function Field({
  label,
  htmlFor,
  children,
  error,
  hint,
}: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={htmlFor}>{label}</label>

      {children}

      {error ? (
        <p id={`${htmlFor}-error`} className={styles.error}>
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${htmlFor}-hint`} className={styles.hint}>
            {hint}
          </p>
        )
      )}
    </div>
  );
}
