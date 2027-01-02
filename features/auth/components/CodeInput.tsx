"use client";

import { useRef, type ClipboardEvent, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import type { CodeInputProps } from "../types/Auth";
import styles from "./Auth.module.css";

const LENGTH = 6;

/**
 * Six separate digits rather than one text field — no OTP component existed
 * anywhere in the codebase, and this is what "professional, modern" looks
 * like for a code entry step (auto-advance, backspace navigation, full-code
 * paste), not a single input styled to look segmented.
 */
export default function CodeInput({
  id,
  value,
  onChange,
  disabled,
  invalid,
}: CodeInputProps) {
  const t = useTranslations("auth.common");
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  function setDigitAt(index: number, digit: string) {
    const next = value.padEnd(LENGTH, " ").split("");
    next[index] = digit || " ";
    onChange(next.join("").trimEnd());
  }

  function handleChange(index: number, raw: string) {
    const digit = raw.replace(/\D/g, "").slice(-1);
    setDigitAt(index, digit);
    if (digit && index < LENGTH - 1) inputRefs.current[index + 1]?.focus();
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, LENGTH);
    if (!pasted) return;
    event.preventDefault();
    onChange(pasted);
    inputRefs.current[Math.min(pasted.length, LENGTH - 1)]?.focus();
  }

  return (
    <div dir="ltr" role="group" className={styles.code}>
      {Array.from({ length: LENGTH }).map((_, index) => (
        <span key={index} className={styles.control}>
          <input
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            id={index === 0 ? id : undefined}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={1}
            value={value[index] ?? ""}
            disabled={disabled}
            // The field's own label is the first digit's.
            aria-label={
              index === 0 ? undefined : t("codeDigit", { digit: index + 1 })
            }
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? `${id}-error` : undefined}
            onChange={(event) => handleChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={handlePaste}
          />
          <i aria-hidden />
        </span>
      ))}
    </div>
  );
}
