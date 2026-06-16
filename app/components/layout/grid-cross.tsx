import { type CSSProperties } from "react";
import { clsx } from "clsx";

type GridCrossProps = {
  /** Tailwind position utilities placing the cross center, e.g. "left-0 top-0". */
  className?: string;
  /** Length of each arm in pixels. */
  length?: number;
};

export function GridCross({ className, length = 240 }: GridCrossProps) {
  const horizontal: CSSProperties = { width: length };
  const vertical: CSSProperties = { height: length };

  return (
    <span
      className={clsx(
        "pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2",
        className,
      )}
      aria-hidden
    >
      <span
        className="absolute left-1/2 top-1/2 h-px -translate-x-1/2 -translate-y-1/2 bg-[linear-gradient(to_right,transparent,var(--grid-cross),transparent)]"
        style={horizontal}
      />
      <span
        className="absolute left-1/2 top-1/2 w-px -translate-x-1/2 -translate-y-1/2 bg-[linear-gradient(to_bottom,transparent,var(--grid-cross),transparent)]"
        style={vertical}
      />
    </span>
  );
}
