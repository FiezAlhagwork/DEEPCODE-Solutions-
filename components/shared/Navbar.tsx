"use client";

import { useCallback, useId, useRef, useState } from "react";
import { FocusTrap } from "focus-trap-react";
import { useTranslations } from "next-intl";
import { useCurrentSection } from "@/hooks/UseCurrentSection";
import { useHashLinks } from "@/hooks/UseHashLinks";
import { useHeaderMotion } from "@/hooks/UseHeaderMotion";
import { useIsMobile } from "@/hooks/UseMobile";
import { Link } from "@/i18n/navigation";
import AccountEntry from "./AccountEntry";
import LocaleSwitcher from "./LocaleSwitcher";
import Logo from "./Logo";
import NavbarLinks from "./NavbarLinks";
import { NavigationOverlay } from "./NavigationOverlay";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const t = useTranslations("nav");
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  const current = useCurrentSection();
  useHeaderMotion(headerRef);
  // Here because the navbar is on every public page; it covers all their links.
  useHashLinks();

  // There is no menu on a wide screen, so widening the window must close it, or
  // its focus trap would run against content hidden by `display: none`.
  const isMenuOpen = isOpen && isMobile;

  return (
    // Around both, since the button that closes the menu is in the header.
    <FocusTrap
      active={isMenuOpen}
      focusTrapOptions={{
        // The focus stays on the button that was pressed.
        initialFocus: false,
        // Handled by the menu itself, through the same path as its links.
        escapeDeactivates: false,
        allowOutsideClick: true,
        returnFocusOnDeactivate: true,
      }}
    >
      <div>
        <header ref={headerRef} className={styles.header}>
          <div className={styles.bar}>
            <Link href="/" onClick={closeMenu}>
              <Logo stacked className={styles.logo} />
            </Link>

            <NavbarLinks current={current} />

            {/* Language, then the account: "sign in" for a visitor, the avatar
                menu once signed in. */}
            <div className={styles.actions}>
              <LocaleSwitcher plain className={styles.language} />
              <AccountEntry />
            </div>

            <button
              type="button"
              className={styles.toggle}
              onClick={() => setIsOpen(!isMenuOpen)}
              aria-label={t(isMenuOpen ? "closeMenu" : "openMenu")}
              aria-expanded={isMenuOpen}
              aria-controls={menuId}
            >
              <span />
              <span />
            </button>
          </div>
          <div className={styles.rule} />
        </header>

        <NavigationOverlay
          id={menuId}
          isOpen={isMenuOpen}
          onClose={closeMenu}
          current={current}
        />
      </div>
    </FocusTrap>
  );
}
