import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";

import { formatPhone, telHref } from "@/lib/Phone";
import { cn } from "@/lib/Utils";
import { keyboardRows } from "../constants/ContactKeyboard";
import type { ContactKeyboardProps, KeyboardKey } from "../types/Home";
import styles from "./Contact.module.css";

/** What a letter key answers to (see `useKeyPresses`). */
const typesOf = ({ latin, arabic }: KeyboardKey) => {
  if (latin === "⌫") return "backspace";
  if (!arabic) return undefined;
  // The alef key writes all its forms.
  return `${latin.toLowerCase()} ${arabic === "ا" ? "ا أ إ آ" : arabic}`;
};

const SendArrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17 17L7 7M16 7H7v9" />
  </svg>
);

// The contact form's keyboard. Its letters are only a drawing: hidden from
// screen readers, out of the tab order, and they type nothing. What is real is
// the "send" key (a submit button: one on the second row, one on a row of its
// own on a phone, and never both on show) and the two links at the bottom.
export default function ContactKeyboard({
  busy,
  sent,
}: ContactKeyboardProps) {
  const t = useTranslations("contact");
  // Written back to front in Arabic ("963…+") to read right in the footer.
  const phone = `+${t("info.call.detail").replace(/\D/g, "")}`;
  const email = t("info.email.detail");

  const sendKey = {
    type: "submit",
    disabled: busy || sent,
    "data-busy": busy ? "" : undefined,
  } as const;

  return (
    <div className={styles.stage}>
      <div className={styles.keyboard}>
        {keyboardRows.map((row, rowIndex) => (
          <div key={rowIndex} className={styles.keys}>
            {row.map((key, index) => (
              <span
                key={index}
                aria-hidden
                data-types={typesOf(key)}
                className={cn(
                  styles.key,
                  key.arabic ? styles.letter : styles.modifier,
                  key.color && styles.coloured,
                  (key.desktop || key.grow) && styles.desktopOnly,
                )}
                style={
                  { flexGrow: key.grow, "--key": key.color } as CSSProperties
                }
              >
                {key.arabic ? (
                  <>
                    <span className={styles.latin}>{key.latin}</span>
                    <span className={styles.arabic}>{key.arabic}</span>
                  </>
                ) : (
                  key.latin
                )}
              </span>
            ))}
            {rowIndex === 1 && (
              <button
                {...sendKey}
                className={cn(styles.key, styles.send, styles.desktopOnly)}
              >
                <span>{t("form.submitShort")}</span>
                <SendArrow />
              </button>
            )}
          </div>
        ))}

        <div className={cn(styles.keys, styles.phoneOnly)}>
          <button {...sendKey} className={cn(styles.key, styles.send)}>
            <span>{t("form.submit")}</span>
            <SendArrow />
          </button>
        </div>

        <div className={cn(styles.keys, styles.lastRow)}>
          <div
            className={cn(styles.key, styles.dark, styles.contact)}
            style={{ flexGrow: 3.2 }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21s7-6.500 7-11.500a7 7 0 0 0-14 0C5 14.500 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5" />
            </svg>
            <span className={styles.address}>{t("info.visit.detail")}</span>
          </div>
          <a
            href={telHref(phone)}
            data-types="space"
            className={cn(styles.key, styles.contact, styles.call)}
            style={{ flexGrow: 7 }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
            </svg>
            <span>{t("info.call.title")}</span>
            <span dir="ltr" className={styles.number}>
              {formatPhone(phone)}
            </span>
          </a>
          <a
            href={`mailto:${email}`}
            className={cn(styles.key, styles.dark, styles.contact)}
            style={{ flexGrow: 4.2 }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
            </svg>
            <span>{email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
