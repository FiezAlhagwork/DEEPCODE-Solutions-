"use client";

import { AuthenticateWithRedirectCallback } from "@clerk/nextjs";
import { useTranslations } from "next-intl";

import AuthPending from "./AuthPending";

/**
 * The one deliberate exception to "no Clerk prebuilt components" — completing
 * an OAuth redirect is a full-page round trip through Google and back, so
 * *some* landing page is unavoidable. `<AuthenticateWithRedirectCallback>`
 * has no real visual design of its own to reject; it just finishes the
 * handshake and redirects, same as any other piece of infrastructure code.
 */
export default function SsoCallbackView() {
  const t = useTranslations("auth.common");

  return (
    <>
      <AuthPending message={t("finishingSignIn")} />
      <AuthenticateWithRedirectCallback />
    </>
  );
}
