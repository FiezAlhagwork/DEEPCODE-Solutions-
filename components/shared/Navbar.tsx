"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { siteNavLinks } from "@/constants/Site";
import { cn } from "@/lib/Utils";
import { useHashLinks } from "@/hooks/UseHashLinks";
import { useIsMobile } from "@/hooks/UseMobile";
import { Link } from "@/i18n/navigation";
import { NavigationOverlay } from "./NavigationOverlay";
import AccountEntry from "./AccountEntry";
import LocaleSwitcher from "./LocaleSwitcher";
import Logo from "./Logo";


const SCROLL_THRESHOLD = 60;

const Navbar = () => {
  const t = useTranslations("nav");
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  // Here because the navbar is on every public page; it covers all their links.
  useHashLinks();

  const openMenu = useCallback(() => setIsOpen(true), []);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const update = () => {
      const currentScrollY = window.scrollY;
      const atTop = currentScrollY <= 10;

      setIsAtTop(atTop);

      if (atTop) {
        setIsVisible(true);
      } else if (
        currentScrollY > lastScrollY.current &&
        currentScrollY > SCROLL_THRESHOLD
      ) {
        setIsVisible(true);
      } else if (currentScrollY < lastScrollY.current) {
        setIsVisible(false);
      }

      lastScrollY.current = currentScrollY;
    };

    let ticking = false;

    const onScroll = () => {
      if (ticking) return;

      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The drawer is `md:hidden`, so a resize to desktop must close it — otherwise
  // its focus trap would run against content hidden by `display: none`.
  const isMenuOpen = isOpen && isMobile;

  const showNavbar = isVisible || isMenuOpen || isAtTop;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out",
          showNavbar ? "translate-y-0" : "-translate-y-full",
          isAtTop
            ? "border-b border-transparent bg-transparent shadow-none"
            : "border-b border-white/5 bg-[#0D0D0E]/75 shadow-[0_4px_24px_rgba(0,0,0,0.25)] backdrop-blur-md",
        )}
      >
        <nav className="mx-auto max-w-6xl px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Logo stacked className="h-[38px] lg:h-[40px]" />
            </Link>

            <div className="hidden items-center gap-8 md:flex">
              {siteNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {t(link.key)}
                </Link>
              ))}
            </div>

            {/* Language, then the account — "sign in" for a visitor, the
                avatar menu once signed in. The old "contact us" button is
                gone: "contact" is already one of the links. */}
            <div className="hidden items-center gap-3 md:flex">
              <LocaleSwitcher compact />
              <AccountEntry />
            </div>

            <button
              type="button"
              className={cn(
                "flex h-10 w-10 touch-manipulation items-center justify-center rounded-lg border text-foreground transition-all active:scale-95 md:hidden",
                isAtTop
                  ? "border-white/10 bg-white/5"
                  : "border-border/30 bg-secondary/50",
              )}
              onClick={openMenu}
              aria-label={t("openMenu")}
              aria-expanded={isMenuOpen}
            >
              <Menu size={22} />
            </button>
          </div>
        </nav>
      </header>

      <NavigationOverlay isOpen={isMenuOpen} onClose={closeMenu} />
    </>
  );
};

export default Navbar;
