import { Facebook, Github, Instagram, Linkedin } from "lucide-react";
import { useTranslations } from "next-intl";
import { footerNavLinks, footerSocialLinks } from "@/constants/Site";
import { Link } from "@/i18n/navigation";
import { formatPhone, telHref } from "@/lib/Phone";
import { cn } from "@/lib/Utils";
import BackToTop from "./BackToTop";
import Logo from "./Logo";
import styles from "./Footer.module.css";

const socialIcons = { Facebook, Github, Instagram, Linkedin };

export default function Footer() {
  const t = useTranslations("footer");
  const tInfo = useTranslations("contact.info");
  const phone = tInfo("call.detail");
  const email = tInfo("email.detail");
  // Passed as a string so ICU does not group it as a number ("2,026").
  const year = String(new Date().getFullYear());

  return (
    <footer aria-label={t("label")} className={styles.footer}>
      <div className={styles.columns}>
        <div className={styles.brand}>
          <Logo className={styles.logo} />
          <p className={styles.tagline}>{t("tagline")}</p>
        </div>

        <nav aria-labelledby="footer-links" className={styles.column}>
          <h3 id="footer-links">{t("linksTitle")}</h3>
          {footerNavLinks.map((link) => (
            <Link key={link.key} href={link.href}>
              {t(`links.${link.key}`)}
            </Link>
          ))}
        </nav>

        <div className={styles.column}>
          <h3>{t("contactTitle")}</h3>
          <a href={telHref(phone)} dir="ltr">
            {formatPhone(phone)}
          </a>
          <a href={`mailto:${email}`}>{email}</a>
          <span>{tInfo("visit.detail")}</span>
        </div>

        <div className={cn(styles.column, styles.social)}>
          <h3>{t("socialTitle")}</h3>
          {footerSocialLinks.map((social) => {
            const Icon = socialIcons[social.iconName];

            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon aria-hidden />
                {social.label}
              </a>
            );
          })}
        </div>
      </div>

      <div className={styles.bottom}>
        <span>
          {t.rich("copyright", {
            year,
            bdi: (chunks) => <bdi>{chunks}</bdi>,
          })}
        </span>
        <BackToTop />
      </div>
    </footer>
  );
}
