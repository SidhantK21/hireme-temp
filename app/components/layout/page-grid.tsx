import { type ReactNode } from "react";
import { clsx } from "clsx";
import { GridCross } from "./grid-cross";

function GridCrosses() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {/* navbar divider intersections */}
      <GridCross className="left-0 top-(--grid-nav-height)" />
      <GridCross className="right-0 top-(--grid-nav-height)" />

      {/* bottom corners */}
      <GridCross className="bottom-0 left-0" />
      <GridCross className="bottom-0 right-0" />
    </div>
  );
}

export function GridSection({
  children,
  className,
  divider = true,
}: {
  children?: ReactNode;
  className?: string;
  divider?: boolean;
}) {
  return (
    <section
      className={clsx(
        "relative px-6",
        divider && "border-b border-(--grid-line)",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function PageGrid({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full bg-[#050505]">
      <div className="page-grid-bg pointer-events-none fixed inset-0" aria-hidden />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col border-x border-(--grid-line)">
        <GridCrosses />
        {children}
      </div>
    </div>
  );
}
