"use client";

import { useMemo, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";

import { DEFAULT_COUNTRY } from "@/constants/Countries";
import ContactPhoneField from "@/features/contact/components/ContactPhoneField";
import ContactSuccess from "@/features/contact/components/ContactSuccess";
import {
  contactErrorKey,
  isContactPhoneRejection,
  useCreateContactMessage,
} from "@/features/contact/hooks/UseContact";
import {
  createContactSchema,
  MESSAGE_MAX_LENGTH,
  NAME_MAX_LENGTH,
  type ContactFormValues,
} from "@/features/contact/schemas/Contact";
import { buildContactPayload } from "@/features/contact/utils/Contact";
import { useKeyPresses } from "../hooks/UseKeyPresses";
import ContactKeyboard from "./ContactKeyboard";
import Field from "./Field";
import styles from "./Contact.module.css";

const EMPTY: ContactFormValues = {
  name: "",
  email: "",
  country: DEFAULT_COUNTRY,
  phoneNumber: "",
  message: "",
  website: "",
};

// The home page's contact form. It stays in `features/home` as part of the
// section it sits in, and sends through `features/contact` — the same split as
// `ProductCard` opening the requests feature's modal.
//
// `noValidate` for the reason `InviteUserModal` gives: the browser's own check
// on `type="email"` would otherwise block the submit with an untranslated
// bubble before the translated message under the field could show.
export default function ContactForm() {
  const t = useTranslations("contact.form");
  const send = useCreateContactMessage();
  const [sent, setSent] = useState(false);

  const schema = useMemo(() => createContactSchema(t), [t]);
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: EMPTY,
  });
  const { errors, isSubmitting } = form.formState;
  // The fields are only locked while the message is on its way. During the
  // check before it they stay open, or the first wrong one couldn't be focused.
  const busy = send.isPending;

  const formRef = useRef<HTMLFormElement>(null);
  useKeyPresses(formRef);

  async function onSubmit(values: ContactFormValues) {
    // `send.error` is what the form shows; catching keeps `mutateAsync`'s
    // rejection from escaping react-hook-form.
    try {
      await send.mutateAsync(buildContactPayload(values));
      form.reset(EMPTY);
      setSent(true);
    } catch (error) {
      if (isContactPhoneRejection(error)) {
        form.setError("phoneNumber", { message: t("phoneInvalid") });
      }
    }
  }

  const describedBy = (field: keyof ContactFormValues) =>
    errors[field] ? `${field}-error` : undefined;

  return (
    <form
      ref={formRef}
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="relative"
    >
      <div className={styles.body}>
        {sent ? (
          <ContactSuccess onAgain={() => setSent(false)} />
        ) : (
          <>
            <div className={styles.row}>
              <Field
                label={t("name")}
                htmlFor="name"
                error={errors.name?.message}
              >
                <input
                  id="name"
                  type="text"
                  placeholder={t("namePlaceholder")}
                  autoComplete="name"
                  maxLength={NAME_MAX_LENGTH}
                  disabled={busy}
                  className={styles.control}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={describedBy("name")}
                  {...form.register("name")}
                />
              </Field>

              <Controller
                control={form.control}
                name="country"
                render={({ field }) => (
                  <ContactPhoneField
                    countryId="contact-country"
                    numberId="phoneNumber"
                    country={field.value}
                    onCountryChange={field.onChange}
                    numberProps={form.register("phoneNumber")}
                    error={errors.phoneNumber?.message}
                    disabled={busy}
                  />
                )}
              />

              <Field
                label={t("email")}
                htmlFor="email"
                error={errors.email?.message}
              >
                <input
                  id="email"
                  type="email"
                  placeholder={t("emailPlaceholder")}
                  autoComplete="email"
                  dir="ltr"
                  disabled={busy}
                  className={styles.control}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={describedBy("email")}
                  {...form.register("email")}
                />
              </Field>
            </div>

            <Field
              label={t("message")}
              htmlFor="message"
              error={errors.message?.message}
            >
              <textarea
                id="message"
                rows={2}
                placeholder={t("messagePlaceholder")}
                maxLength={MESSAGE_MAX_LENGTH}
                disabled={busy}
                className={styles.control}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={describedBy("message")}
                {...form.register("message")}
              />
            </Field>

            {/* The honeypot. Parked off-screen rather than `display:none`,
                which some bots skip; hidden from assistive tech and the tab
                order, so no person ever fills it. A value here means a bot,
                and the backend quietly drops the message. */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-s-[10000px] top-0 h-px w-px overflow-hidden opacity-0"
            >
              <label htmlFor="website">{t("website")}</label>
              <input
                id="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...form.register("website")}
              />
            </div>
          </>
        )}

        <div className={styles.status} aria-live="polite">
          {busy && <p>{t("sending")}</p>}
          {send.isError && <p role="alert">{t(contactErrorKey(send.error))}</p>}
        </div>
      </div>

      <ContactKeyboard busy={busy || isSubmitting} sent={sent} />

      <p className={styles.note}>{t("note")}</p>
    </form>
  );
}
