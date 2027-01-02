import { useTranslations } from "next-intl";

import AuthPending from "@/features/auth/components/AuthPending";

// Same role lookup as the sign-in route's — see the note there.
export default function SignUpLoading() {
  const t = useTranslations("common");

  return <AuthPending message={t("checking")} />;
}
