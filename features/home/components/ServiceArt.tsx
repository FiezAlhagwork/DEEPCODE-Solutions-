import type { ReactNode } from "react";
import type { ServiceArtProps, ServiceKey } from "../types/Home";
import styles from "./Services.module.css";

const SERVER_UNITS = [0, 1, 2, 3];

// The drawings, copied from the design. The class names are its small loops.
const art: Record<ServiceKey, ReactNode> = {
  web: (
    <>
      <rect x="6" y="6" width="268" height="158" rx="10" fill="#1b1029" stroke="#6d3c94" />
      <g fill="#c58af0">
        <circle cx="20" cy="18" r="3" />
        <circle cx="31" cy="18" r="3" />
        <circle cx="42" cy="18" r="3" />
      </g>
      <path d="M6 30h268" stroke="#6d3c94" />
      <rect x="20" y="44" width="110" height="11" rx="4" fill="#fff" />
      <rect x="20" y="62" width="78" height="11" rx="4" fill="#fff" />
      <path d="M22 90h96M22 102h70" stroke="#8b6aa6" strokeWidth="5" />
      <rect x="20" y="122" width="66" height="24" rx="7" fill="#7814b7" />
      <g className={styles.nt}>
        <rect x="148" y="44" width="110" height="102" rx="8" fill="#7814b7" />
        <path d="M148 122l32-30 24 18 18-14 36 28v14a8 8 0 0 1-8 8h-94a8 8 0 0 1-8-8z" fill="#c58af0" />
        <circle cx="234" cy="66" r="9" fill="#fff" />
      </g>
    </>
  ),
  webApps: (
    <>
      <rect x="6" y="6" width="268" height="158" rx="10" fill="#1b1029" stroke="#6d3c94" />
      <rect x="6" y="6" width="50" height="158" rx="10" fill="#2b1342" />
      <path d="M18 28h26M18 48h18M18 64h24M18 80h16" stroke="#c58af0" strokeWidth="5" />
      <g fill="#2b1342">
        <rect x="68" y="18" width="60" height="36" rx="6" />
        <rect x="136" y="18" width="60" height="36" rx="6" />
        <rect x="204" y="18" width="60" height="36" rx="6" />
        <rect x="68" y="64" width="196" height="90" rx="6" />
      </g>
      <path d="M78 36h34M146 36h26M214 36h32" stroke="#fff" strokeWidth="7" />
      <g fill="#c58af0">
        <rect className={styles.up} x="82" y="110" width="16" height="34" rx="3" />
        <rect className={styles.up} x="112" y="94" width="16" height="50" rx="3" />
        <rect className={styles.up} x="142" y="104" width="16" height="40" rx="3" />
        <rect className={styles.up} x="172" y="86" width="16" height="58" rx="3" />
        <rect className={styles.up} x="202" y="92" width="16" height="52" rx="3" />
      </g>
      <rect className={styles.up} x="232" y="76" width="16" height="68" rx="3" fill="#fff" />
    </>
  ),
  mobile: (
    <>
      <rect x="92" y="3" width="96" height="164" rx="16" fill="#1b1029" stroke="#c58af0" strokeWidth="2.5" />
      <rect x="124" y="9" width="32" height="6" rx="3" fill="#0b0813" />
      <rect x="102" y="58" width="76" height="46" rx="9" fill="#7814b7" />
      <path d="M110 72h30M110 88h44" stroke="#fff" strokeWidth="5" />
      <rect x="102" y="112" width="35" height="32" rx="7" fill="#2b1342" />
      <rect x="143" y="112" width="35" height="32" rx="7" fill="#2b1342" />
      <circle cx="119" cy="128" r="7" fill="#c58af0" />
      <rect x="154" y="121" width="14" height="14" rx="4" fill="#c58af0" />
      <g className={styles.nt}>
        <rect x="98" y="22" width="84" height="28" rx="9" fill="#fff" />
        <circle cx="112" cy="36" r="7" fill="#7814b7" />
        <path d="M126 32h46M126 41h30" stroke="#8b6aa6" strokeWidth="4" />
      </g>
      <path d="M112 156h10M135 156h10M158 156h10" stroke="#c58af0" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  graphic: (
    <>
      <g stroke="#4d2a6b">
        <path d="M140 6v158M20 85h240M70 15l140 140M210 15L70 155" />
        <circle cx="140" cy="85" r="60" />
        <circle cx="140" cy="85" r="37" />
      </g>
      <path className={styles.dr} d="M94 112C94 36 186 36 186 85S122 136 140 85" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      <path d="M94 112V46M186 85V36" stroke="#c58af0" strokeWidth="2" />
      <g fill="#fff" stroke="#9a3bdc" strokeWidth="3">
        <rect x="88" y="106" width="12" height="12" />
        <rect x="180" y="79" width="12" height="12" />
      </g>
      <g fill="#c58af0">
        <circle cx="94" cy="46" r="6" />
        <circle cx="186" cy="36" r="6" />
      </g>
    </>
  ),
  uiux: (
    <>
      <g stroke="#8b6aa6" strokeWidth="1.5" strokeDasharray="5 4">
        <rect x="12" y="10" width="256" height="24" />
        <rect x="12" y="44" width="150" height="70" />
        <path d="M12 44l150 70M162 44L12 114" />
        <rect x="12" y="124" width="70" height="36" />
        <rect x="92" y="124" width="70" height="36" />
      </g>
      <rect x="176" y="44" width="92" height="116" fill="#7814b7" stroke="#fff" strokeWidth="2" />
      <g fill="#fff">
        <rect x="172" y="40" width="8" height="8" />
        <rect x="264" y="40" width="8" height="8" />
        <rect x="172" y="156" width="8" height="8" />
        <rect x="264" y="156" width="8" height="8" />
      </g>
      <path className={styles.cu} d="M216 100v32l9-8 6 14 8-3-6-14h12z" fill="#fff" stroke="#1b1029" strokeWidth="2" />
    </>
  ),
  hosting: SERVER_UNITS.map((unit) => {
    const y = 8 + unit * 40;
    const middle = y + 17;
    const active = unit === 1;
    return (
      <g key={unit}>
        <rect
          x="40"
          y={y}
          width="200"
          height="34"
          rx="6"
          fill={active ? "#7814b7" : "#2b1342"}
          stroke="#8a4bb8"
        />
        <circle
          className={styles.bk}
          style={{ animationDelay: `${unit * 0.3}s` }}
          cx="56"
          cy={middle}
          r="4.5"
          fill="#c58af0"
        />
        <circle
          className={styles.bk}
          style={{ animationDelay: `${unit * 0.2 + 0.5}s` }}
          cx="70"
          cy={middle}
          r="4.5"
          fill="#fff"
        />
        <path
          d={`M96 ${y + 11}h128M96 ${middle}h128M96 ${y + 23}h128`}
          stroke={active ? "#c58af0" : "#6d3c94"}
          strokeWidth="3"
          strokeDasharray="14 5"
        />
      </g>
    );
  }),
};

/** What a service looks like once it is built. */
export default function ServiceArt({ service }: ServiceArtProps) {
  return (
    <svg viewBox="0 0 280 170" fill="none" aria-hidden="true">
      {art[service]}
    </svg>
  );
}
