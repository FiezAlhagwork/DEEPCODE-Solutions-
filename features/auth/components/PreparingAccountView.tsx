"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";

import { Link, useRouter } from "@/i18n/navigation";
import { useMyProfile } from "../hooks/UseAuth";
import type { PreparingAccountViewProps } from "../types/Auth";
import { landingPathForProfile } from "../utils/Auth";
import AuthButton from "./AuthButton";
import AuthHeading from "./AuthHeading";
import styles from "./Auth.module.css";

// The stop between finishing sign-up and using the site. A new account's
// record in our database lands a moment after Clerk's, and anything done in
// that gap — ordering a server, the admin gate reading a role — would fail or
// guess. So this waits for `GET /api/auth/me` to say the account is ready,
// then carries on: to `returnTo` when there is one (the product a visitor was
// ordering), otherwise wherever their role belongs. An account that already
// existed passes straight through on the first check.
export default function PreparingAccountView({
  returnTo,
}: PreparingAccountViewProps) {
  const t = useTranslations("auth.preparing");
  const router = useRouter();
  const { profile, ready, timedOut, retry } = useMyProfile();

  useEffect(() => {
    if (ready && profile) {
      router.replace(returnTo ?? landingPathForProfile(profile));
    }
  }, [ready, profile, returnTo, router]);

  return (
    <div role="status" aria-live="polite">
      {timedOut ? (
        <>
          <AuthHeading title={t("slowTitle")} subtitle={t("slowDescription")} />
          <AuthButton type="button" onClick={retry}>
            {t("retry")}
          </AuthButton>
          <div className={styles.choices}>
            <Link href="/" className={styles.link}>
              {t("home")}
            </Link>
          </div>
        </>
      ) : (
        <>
          <AuthHeading title={t("title")} subtitle={t("description")} />
          <span aria-hidden className={styles.spinner} />
        </>
      )}
    </div>
  );
}
