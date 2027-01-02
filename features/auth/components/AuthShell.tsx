import Image from "next/image";
import { useTranslations } from "next-intl";

import LocaleSwitcher from "@/components/shared/LocaleSwitcher";
import Logo from "@/components/shared/Logo";
import { Link } from "@/i18n/navigation";
import type { ChildrenProps } from "@/types/Shared";
import styles from "./Auth.module.css";

// What every sign-in and sign-up step is shown in: the picture on one side, the
// step on the other. It stays in place as the steps change.
export default function AuthShell({ children }: ChildrenProps) {
  const t = useTranslations("auth.common");

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <Link href="/">
          <Logo stacked className={styles.logo} />
        </Link>
        <nav>
          <Link href="/">{t("backToSite")}</Link>
          <LocaleSwitcher plain />
        </nav>
      </header>

      <div className={styles.picture}>
        <Image
          src="/deepcode-auth-scene.webp"
          alt=""
          width={1290}
          height={1230}
          sizes="(max-width: 900px) 420px, 105vh"
          preload
        />
      </div>

      <main className={styles.main}>
        <div className={styles.panel}>{children}</div>
      </main>
    </div>
  );
}
