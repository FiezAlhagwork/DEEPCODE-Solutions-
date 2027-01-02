import AuthShell from "@/features/auth/components/AuthShell";
import QueryProvider from "@/providers/QueryProvider";
import type { ChildrenProps } from "@/types/Shared";

// The chrome for Clerk's embedded sign-in/sign-up/accept-invitation
// views — no public Navbar/Footer (see `(site)`), no AdminShell (see
// `admin/`). Sibling route group to both.
export default function AuthLayout({ children }: ChildrenProps) {
  return (
    <AuthShell>
      {/* `/preparing` polls the account through TanStack Query. */}
      <QueryProvider>{children}</QueryProvider>
    </AuthShell>
  );
}
