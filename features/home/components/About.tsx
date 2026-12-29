"use client";

import { useTranslations } from "next-intl";
import { featureItems } from "../constants/Home";
import { useAboutCircuit } from "../hooks/UseAboutCircuit";
import AboutChip from "./AboutChip";
import HeroButton from "./HeroButton";
import styles from "./About.module.css";
import heroStyles from "./Hero.module.css";

/** Who we are: a processor wired to the three things we stand for, sending a
 *  pulse to each card in turn. */
export default function About() {
  const t = useTranslations("about");
  const tItems = useTranslations("features.items");
  const {
    wrapRef,
    topRef,
    textRef,
    chipRef,
    bodyRef,
    cardsRef,
    wiresRef,
    pulsesRef,
    textEntrance,
    circuitEntrance,
  } = useAboutCircuit();

  return (
    <section
      id="about"
      aria-label={t("sectionLabel")}
      className={styles.about}
    >
      <div
        ref={wrapRef}
        className={styles.wrap}
        data-circuit={circuitEntrance}
      >
        {/* The paths get their `d` from the measured layout. */}
        <svg className={styles.wires} aria-hidden="true">
          <g ref={wiresRef}>
            {featureItems.map(({ key }) => (
              <path key={key} className={styles.b} pathLength="1" />
            ))}
          </g>
          <g ref={pulsesRef}>
            {featureItems.map(({ key }) => (
              <path key={key} className={styles.p} />
            ))}
          </g>
        </svg>

        <div ref={topRef} className={styles.top}>
          <div ref={textRef} className={styles.text} data-text={textEntrance}>
            <span className={styles.ey}>{t("badge")}</span>
            <h2>
              {t.rich("title", {
                br: () => <br />,
                hl: (chunks) => <em>{chunks}</em>,
              })}
            </h2>
            <p className={styles.tx}>{t("description")}</p>
            {/* Its own box: the button's beam is an animation already. */}
            <div>
              <HeroButton href="/#contact" variant="primary">
                {t("cta")}
                <span className={heroStyles.e}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 12H4.5M11 5l-7 7 7 7" />
                  </svg>
                </span>
              </HeroButton>
            </div>
          </div>
          <AboutChip label={t("imageAlt")} chipRef={chipRef} bodyRef={bodyRef} />
        </div>

        <div ref={cardsRef} className={styles.cards}>
          {featureItems.map(({ key, icon }) => (
            <article key={key} className={styles.card}>
              <span className={styles.ic}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={icon} />
                </svg>
              </span>
              <div>
                <h3>{tItems(`${key}.title`)}</h3>
                <p>{tItems(`${key}.description`)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
