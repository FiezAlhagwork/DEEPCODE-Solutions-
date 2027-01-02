import { useTranslations } from "next-intl";
import { teamMembers } from "../constants/Team";
import TeamLineup from "./TeamLineup";
import styles from "./Team.module.css";

export default function Team() {
  const t = useTranslations("team");

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className={styles.section}
    >
      <header className={styles.head}>
        <small>{t("badge")}</small>
        <h2 id="team-heading">
          {t.rich("title", { hl: (chunks) => <em>{chunks}</em> })}
        </h2>
        <p>{t("description")}</p>
      </header>

      <TeamLineup members={teamMembers} />

      {/* A plain link, not `Link`: that one does nothing when the address already
          ends in #contact, so a second press would leave the visitor here. The
          form is always on this same page. */}
      <a href="#contact" className={styles.join}>
        <b>{t("joinTitle")}</b>
        <span>{t("joinText")}</span>
        <span className={styles.joinAction}>
          {t("joinCta")}
          {/* Drawn for Arabic, up and to the left; the CSS turns it round for
              English. */}
          <i className={styles.arrow}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17 17L7 7M16 7H7v9" />
            </svg>
          </i>
        </span>
      </a>
    </section>
  );
}
