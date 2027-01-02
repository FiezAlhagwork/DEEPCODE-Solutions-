"use client";

import { useUser } from "@clerk/nextjs";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";

import { useSignOut } from "@/hooks/UseSignOut";
import AuthButton from "./AuthButton";
import AuthHeading from "./AuthHeading";

/**
 * Shown instead of the invitation form when the visitor already has a session.
 * Clerk runs in single-session mode, so `signUp.create({ strategy: "ticket" })`
 * would be rejected with `session_exists` no matter what — and an invitation is
 * very often opened by someone already signed in as a different account.
 *
 * Signing out returns to this same invitation link, ticket included, so the
 * invite doesn't have to be dug back out of an email that was already opened.
 */
export default function AlreadySignedInCard() {
  const t = useTranslations("auth.acceptInvitation");
  const tHeader = useTranslations("admin.header");
  const locale = useLocale();
  const { user } = useUser();
  const searchParams = useSearchParams();

  const ticket = searchParams.get("__clerk_ticket");
  const returnUrl = `/${locale}/accept-invitation${
    ticket ? `?__clerk_ticket=${encodeURIComponent(ticket)}` : ""
  }`;
  const { signOut, loading } = useSignOut(returnUrl);

  return (
    <>
      <AuthHeading
        title={t("signedInTitle")}
        subtitle={t("signedInDescription", {
          email: user?.primaryEmailAddress?.emailAddress ?? "",
        })}
      />
      <AuthButton type="button" loading={loading} onClick={signOut}>
        {tHeader("signOut")}
      </AuthButton>
    </>
  );
}
