"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useTypedLines } from "../hooks/UseTypedLines";
import type { TeamLineupProps } from "../types/Team";
import styles from "./Team.module.css";

/** The team side by side, each in a column of their own. */
export default function TeamLineup({ members }: TeamLineupProps) {
  const t = useTranslations("team");
  const ref = useRef<HTMLDivElement>(null);
  useTypedLines(ref);

  return (
    <div ref={ref} className={styles.lineup}>
      {members.map(({ key, image, color, scale, code }) => {
        const name = t(`members.${key}.name`);
        return (
          <article
            key={key}
            data-member={key}
            className={styles.member}
            style={
              {
                "--color": color,
                "--scale": scale,
                "--letters": code.length,
              } as CSSProperties
            }
          >
            <div className={styles.photo}>
              <Image
                src={image}
                alt={name}
                width={1000}
                height={1550}
                sizes="(max-width: 800px) 50vw, 25vw"
              />
            </div>
            <div className={styles.panel}>
              <h3>{name}</h3>
              <small>{t(`members.${key}.role`)}</small>
              <code aria-hidden="true">{code}</code>
            </div>
          </article>
        );
      })}
    </div>
  );
}
