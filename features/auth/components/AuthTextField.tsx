import type { AuthTextFieldProps } from "../types/Auth";
import AuthField from "./AuthField";
import styles from "./Auth.module.css";

/** An underlined text field, with a light along the line while it is in use. */
export default function AuthTextField({
  id,
  label,
  error,
  ...input
}: AuthTextFieldProps) {
  return (
    <AuthField id={id} label={label} error={error}>
      <span className={styles.control}>
        <input
          type="text"
          {...input}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <i aria-hidden />
      </span>
    </AuthField>
  );
}
