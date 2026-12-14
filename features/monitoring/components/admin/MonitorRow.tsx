import type { MonitorRowProps } from "../../types/Monitoring";

// One labelled line of a project card. Every row — server, CPU, the checks —
// shares it so their label column and value column line up down the card.
export default function MonitorRow({ label, children, meta }: MonitorRowProps) {
  return (
    <div className="flex flex-col gap-1 py-2.5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-ink-muted">{label}</span>
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          {children}
        </div>
      </div>
      {meta && (
        <div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-0.5 text-xs text-ink-faint">
          {meta}
        </div>
      )}
    </div>
  );
}
