"use client";

import { useEffect, useRef } from "react";
import { CircleCheck } from "lucide-react";
import { useTranslations } from "next-intl";

import styles from "@/features/home/components/Contact.module.css";
import type { ContactSuccessProps } from "../types/Contact";

// Takes the fields' place, above the keyboard, once a message is sent: a toast
// is gone in seconds and easy to miss, and the form sitting there empty again
// reads as though nothing happened. Focus moves to the heading so a screen
// reader announces the result instead of staying on a button that no longer
// does anything, and so a phone scrolls up to it from the "send" key.
export default function ContactSuccess({ onAgain }: ContactSuccessProps) {
  const t = useTranslations("contact.form.success");
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className={styles.success}>
      <CircleCheck aria-hidden />
      <h3 ref={headingRef} tabIndex={-1}>
        {t("title")}
      </h3>
      <p>{t("description")}</p>
      <button type="button" onClick={onAgain}>
        {t("again")}
      </button>
    </div>
  );
}
