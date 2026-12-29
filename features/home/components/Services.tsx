"use client";

import { useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useEntrance } from "@/hooks/UseEntrance";
import { serviceItems } from "../constants/Home";
import { useServicesBelt } from "../hooks/UseServicesBelt";
import ServicesBelt from "./ServicesBelt";
import styles from "./Services.module.css";

/** Longer than any of the entrances in Services.module.css. */
const ENTRANCE_MS = 1400;

/** Our services on a conveyor that runs by itself: code goes in on one side of
 *  the light line and comes out as the finished product on the other. */
export default function Services() {
  const t = useTranslations("services");
  const { sectionRef, beltRef, current } = useServicesBelt(
    useLocale() === "ar",
  );
  const headRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const head = useEntrance("services-head", headRef, 0.3, ENTRANCE_MS);
  const belt = useEntrance("services-belt", beltRef, 0.4, ENTRANCE_MS);
  const info = useEntrance("services-info", infoRef, 0.3, ENTRANCE_MS);
  const shown = serviceItems[current].key;

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className={styles.services}
    >
      <div ref={headRef} className={styles.hd} data-enter={head}>
        <div className={styles.ey}>{t("badge")}</div>
        <h2 id="services-heading">
          {t.rich("title", { hl: (chunks) => <em>{chunks}</em> })}
        </h2>
        <p>{t("description")}</p>
      </div>

      <ServicesBelt beltRef={beltRef} entrance={belt} />

      <div
        ref={infoRef}
        className={styles.info}
        data-enter={info}
        aria-hidden="true"
      >
        {/* The key remounts the text, which is what replays its entrance. */}
        <div key={shown} className={styles.in}>
          <h3>{t(`items.${shown}.title`)}</h3>
          <p>{t(`items.${shown}.description`)}</p>
        </div>
      </div>

      {/* What search engines and screen readers get, all six at once. It is
          also what visitors who ask for less motion see. */}
      <ul className={styles.all}>
        {serviceItems.map(({ key }) => (
          <li key={key}>
            <h3>{t(`items.${key}.title`)}</h3>
            <p>{t(`items.${key}.description`)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
