import { cn } from "@/lib/Utils";
import type { UsageBarProps, UsageTone } from "../../types/Monitoring";
import { usageTone } from "../../utils/Monitoring";

const fills: Record<UsageTone, string> = {
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
};

const texts: Record<UsageTone, string> = {
  success: "text-ink",
  warning: "text-warning",
  danger: "text-danger",
};

// CPU, RAM or disk as a percentage and a bar. The bar fills from the inline start,
// so it grows right-to-left on the Arabic pages like everything else.
export default function UsageBar({
  label,
  value,
  detail,
  toneFor = usageTone,
  marker,
}: UsageBarProps) {
  const tone = value === null ? null : toneFor(value);
  const percent = value === null ? 0 : Math.min(Math.max(value, 0), 100);

  return (
    <div className="flex flex-col gap-1.5 py-2.5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-ink-muted">{label}</span>
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          {marker}
          <span
            dir="ltr"
            className={cn(
              "text-sm font-medium tabular-nums",
              tone ? texts[tone] : "text-ink-faint",
            )}
          >
            {value === null ? "—" : `${value}%`}
          </span>
        </div>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value ?? undefined}
        className="h-1.5 overflow-hidden rounded-full bg-surface-3"
      >
        {tone && (
          <div
            className={cn("h-full rounded-full transition-[width]", fills[tone])}
            style={{ width: `${percent}%` }}
          />
        )}
      </div>
      {detail && (
        <span dir="auto" className="self-end text-xs tabular-nums text-ink-faint">
          {detail}
        </span>
      )}
    </div>
  );
}
