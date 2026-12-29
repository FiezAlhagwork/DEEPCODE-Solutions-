import {
  chipLogo,
  chipNodes,
  chipPinColumns,
  chipPinRows,
  chipTraces,
} from "../constants/AboutChip";
import type { AboutChipProps } from "../types/Home";
import styles from "./About.module.css";

/** The processor with the logo on it. Never mirrored: SVG coordinates ignore
 *  the page's direction, so the logo reads the same in Arabic and English. */
export default function AboutChip({ label, chipRef, bodyRef }: AboutChipProps) {
  return (
    <div ref={chipRef} className={styles.chip}>
      <svg viewBox="0 0 560 360" role="img" aria-label={label}>
        <defs>
          <linearGradient id="about-chip-body" x2="0" y2="1">
            <stop stopColor="#2d1544" />
            <stop offset="1" stopColor="#140a1f" />
          </linearGradient>
        </defs>

        <g className={styles.deco}>
          {chipTraces.map((d) => (
            <path key={d} d={d} pathLength="1" />
          ))}
        </g>
        <g className={styles.nodes}>
          {chipNodes.map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" />
          ))}
        </g>

        <g fill="#c58af0">
          {chipPinColumns.map((x) => (
            <g key={x}>
              <rect x={x} y="108" width="8" height="16" rx="2" />
              <rect x={x} y="296" width="8" height="16" rx="2" />
            </g>
          ))}
          {chipPinRows.map((y) => (
            <g key={y}>
              <rect x="178" y={y} width="16" height="8" rx="2" />
              <rect x="366" y={y} width="16" height="8" rx="2" />
            </g>
          ))}
        </g>

        <rect
          className={styles.ring}
          x="192"
          y="122"
          width="176"
          height="176"
          rx="20"
        />
        <rect
          ref={bodyRef}
          x="192"
          y="122"
          width="176"
          height="176"
          rx="20"
          fill="url(#about-chip-body)"
          stroke="#a34fe0"
          strokeWidth="2"
        />
        <circle cx="208" cy="138" r="5" fill="#c58af0" />
        <rect
          className={styles.die}
          x="214"
          y="144"
          width="132"
          height="132"
          rx="12"
        />
        <path
          d="M222 162v-10h10M338 162v-10h-10M222 258v10h10M338 258v10h-10"
          stroke="#d9a8ff"
          strokeWidth="2.5"
          fill="none"
        />
        <svg x="232" y="181" width="96" height="57" viewBox="0 0 251.6 149">
          <path fill="#fff" fillRule="evenodd" d={chipLogo} />
        </svg>
      </svg>
    </div>
  );
}
