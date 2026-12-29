import { memo } from "react";
import { JetBrains_Mono } from "next/font/google";
import { useLocale, useTranslations } from "next-intl";
import { serviceItems } from "../constants/Home";
import type { ServicesBeltProps } from "../types/Home";
import ServiceArt from "./ServiceArt";
import styles from "./Services.module.css";

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "500",
  preload: false,
});

const SPARKS = Array.from({ length: 14 }, (_, index) => index);

/** The conveyor: every service twice, as code and as the finished product, in
 *  two layers that the light line reveals one half of each. Decorative, so
 *  hidden from screen readers. utils/ServicesBelt.ts relies on the order of the
 *  three children. Memoised: it never changes when another service is shown. */
export default memo(function ServicesBelt({
  beltRef,
  entrance,
}: ServicesBeltProps) {
  const t = useTranslations("services.items");
  // Finished products sit on the reading-end side: left in Arabic, right in
  // English.
  const rtl = useLocale() === "ar";

  return (
    <div
      ref={beltRef}
      className={styles.belt}
      data-enter={entrance}
      aria-hidden="true"
    >
      <div className={`${styles.lay} ${styles.code} ${rtl ? styles.R : styles.L}`}>
        {serviceItems.map(({ key, code }) => (
          <div key={key} className={styles.cd}>
            <pre className={jetBrainsMono.className}>
              {/* The quoted parts land on the odd places. */}
              {code
                .split(/("[^"]*")/)
                .map((part, index) =>
                  index % 2 ? <i key={index}>{part}</i> : part,
                )}
            </pre>
            <b>{t(`${key}.title`)}</b>
          </div>
        ))}
      </div>
      <div className={`${styles.lay} ${styles.prod} ${rtl ? styles.L : styles.R}`}>
        {serviceItems.map(({ key }) => (
          <div key={key} className={styles.cd}>
            <ServiceArt service={key} />
            <b>{t(`${key}.title`)}</b>
          </div>
        ))}
      </div>
      <div className={styles.scan}>
        {SPARKS.map((spark) => (
          <u key={spark} />
        ))}
      </div>
    </div>
  );
});
