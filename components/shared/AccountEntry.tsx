"use client";

import { useUser } from "@clerk/nextjs";
import { useLocale, useTranslations } from "next-intl";

import SignOutButton from "@/components/admin/SignOutButton";
import Avatar from "@/components/kit/Avatar";
import { authPageHref } from "@/features/auth/utils/Auth";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/Utils";
import type { AccountEntryProps } from "@/types/Shared";
import AccountMenu from "./AccountMenu";
import styles from "./Navbar.module.css";

// The navbar's way into an account. A visitor gets a "sign in" link; a
// signed-in person gets their avatar, a menu in the bar, and in the phone's menu
// a plain row plus sign-out. It always points at the customer area; an admin who
// follows it is sent on to the panel by that page, so the navbar never has to
// know anyone's role.
//
// Until Clerk has loaded, a same-sized empty box holds the spot, so the bar
// doesn't jump sideways when the real control arrives.
export default function AccountEntry({
  variant = "inline",
  onNavigate,
}: AccountEntryProps) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const { isLoaded, isSignedIn, user } = useUser();

  // Back to this page after signing in — except from the home page, which is
  // where the sign-in flow ends up anyway.
  const returnTo = pathname === "/" ? undefined : pathname;
  const block = variant === "block";

  if (!isLoaded) {
    return (
      <span aria-hidden className={cn("block h-7", block ? "w-24" : "w-36")} />
    );
  }

  if (!isSignedIn) {
    return (
      <Link
        href={authPageHref("/sign-in", returnTo)}
        onClick={onNavigate}
        className={block ? undefined : styles.signIn}
      >
        {t("signIn")}
        {!block && (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        )}
      </Link>
    );
  }

  const name =
    [user.firstName, user.lastName].filter(Boolean).join(" ") ||
    t("myRequests");
  const email = user.primaryEmailAddress?.emailAddress;

  if (!block) {
    return <AccountMenu name={name} email={email} imageUrl={user.imageUrl} />;
  }

  return (
    <>
      <Link
        href="/account/requests"
        onClick={onNavigate}
        className={styles.account}
      >
        <Avatar name={name} imageUrl={user.imageUrl} size="sm" />
        <span>
          {t("myRequests")}
          {email && (
            <span dir="ltr" className={styles.email}>
              {email}
            </span>
          )}
        </span>
      </Link>
      <SignOutButton variant="button" redirectUrl={`/${locale}`} />
    </>
  );
}
