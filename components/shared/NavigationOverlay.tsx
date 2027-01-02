"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { siteNavLinks } from "@/constants/Site";
import { Link } from "@/i18n/navigation";
import type { NavigationOverlayProps } from "@/types/Shared";
import AccountEntry from "./AccountEntry";
import LocaleSwitcher from "./LocaleSwitcher";
import styles from "./Navbar.module.css";

// The phone's menu: the whole screen, behind the header, whose button opens and
// closes it. It stays mounted so it can fade, so `inert` is what keeps its links
// out of the tab order and the accessibility tree while it is closed.
export function NavigationOverlay({
  id,
  isOpen,
  onClose,
  current,
}: NavigationOverlayProps) {
  const t = useTranslations("nav");

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      id={id}
      className={styles.menu}
      data-open={isOpen ? "" : undefined}
      inert={!isOpen}
    >
      <nav aria-label={t("menuLabel")}>
        {siteNavLinks.map(({ key, section }) => (
          <Link
            key={key}
            href={`/#${section}`}
            onClick={onClose}
            aria-current={section === current ? "true" : undefined}
          >
            {t(key)}
          </Link>
        ))}
      </nav>

      <div className={styles.menuEnd}>
        <AccountEntry variant="block" onNavigate={onClose} />
        <LocaleSwitcher plain className={styles.language} onSwitch={onClose} />
      </div>
    </div>
  );
}
