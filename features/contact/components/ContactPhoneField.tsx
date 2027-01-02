"use client";

import { useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";

import styles from "@/features/home/components/Contact.module.css";
import Field from "@/features/home/components/Field";
import { useHydrated } from "@/hooks/UseHydrated";
import { countryOptions, dialCodeOf, phonePlaceholder } from "@/lib/Phone";
import type { ContactPhoneFieldProps } from "../types/Contact";

// The contact form's phone number, in the public site's own field style rather
// than the kit's (the order modal's `PhoneField`): this sits on the landing
// page next to the name and email inputs, and has to look like them. Same
// behaviour though — the country is its own native select, because the
// backend only accepts a full international number and will not guess one.
export default function ContactPhoneField({
  countryId,
  numberId,
  country,
  onCountryChange,
  numberProps,
  error,
  disabled,
}: ContactPhoneFieldProps) {
  const t = useTranslations("contact.form");
  const locale = useLocale();
  const hydrated = useHydrated();
  const dial = dialCodeOf(country);

  // The full list comes from `Intl.DisplayNames`, whose names and ordering
  // differ between Node and the browser — rendered on the server, it failed
  // hydration. The form sits on the server-rendered home page (the order
  // modal's picker only ever renders in the browser), so the server and the
  // first client pass show just the selected country's code, and the full
  // list takes over once hydrated.
  const options = useMemo(
    () =>
      hydrated
        ? countryOptions(locale)
        : [{ iso: country, name: "", label: `+${dial}` }],
    [hydrated, locale, country, dial],
  );
  const name = options.find((option) => option.iso === country)?.name;

  return (
    <Field
      label={t("phone")}
      htmlFor={numberId}
      error={error}
      hint={t("phoneHint")}
    >
      <div className={styles.phone}>
        <div className={styles.country}>
          <select
            id={countryId}
            aria-label={t("country")}
            value={country}
            disabled={disabled}
            onChange={(event) => onCountryChange(event.target.value)}
            className={styles.control}
          >
            {options.map((option) => (
              <option key={option.iso} value={option.iso}>
                {option.label}
              </option>
            ))}
          </select>
          {/* What the closed select shows: a long name is cut short, and its
              code stays. */}
          <span aria-hidden className={styles.countryName}>
            {name && <span>{name}</span>}
            <span dir="ltr">+{dial}</span>
          </span>
        </div>

        {/* A latin-only island, like the email input: digits read left to
            right in both locales. */}
        <input
          {...numberProps}
          id={numberId}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder={phonePlaceholder(country)}
          dir="ltr"
          disabled={disabled}
          className={styles.control}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${numberId}-${error ? "error" : "hint"}`}
        />
      </div>
    </Field>
  );
}
