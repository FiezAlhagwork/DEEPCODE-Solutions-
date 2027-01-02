import { useState } from "react";
import { useClerk } from "@clerk/nextjs";
import { useLocale } from "next-intl";

/** Signs out and lands on `redirectUrl`, or the sign-in page without one. */
export function useSignOut(redirectUrl?: string) {
  const { signOut } = useClerk();
  const locale = useLocale();
  const [loading, setLoading] = useState(false);

  async function handleSignOut() {
    setLoading(true);
    try {
      await signOut({ redirectUrl: redirectUrl ?? `/${locale}/sign-in` });
    } catch {
      // Clerk already surfaces its own console error; re-enable the button
      // rather than leaving it stuck disabled on a failed sign-out.
      setLoading(false);
    }
  }

  return { signOut: handleSignOut, loading };
}
