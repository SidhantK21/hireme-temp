"use client";

import { GridCross } from "../layout/grid-cross";

const companies = [
  "Acme",
  "Globex",
  "Vertex",
  "Nimbus",
  "Quanta",
  "Aperture",
  "Initech",
  "Umbra",
];

function MarqueeGroup() {
  return (
    <div className="flex shrink-0 items-center gap-16 pr-16">
      {companies.map((name) => (
        <span
          key={name}
          className="whitespace-nowrap font-(family-name:--font-display) text-xl font-semibold text-white/35"
        >
          {name}
        </span>
      ))}
    </div>
  );
}

export function TrustedBy() {
  return (
    <section className="group relative -mx-6 flex flex-col items-center border-b border-(--grid-line) px-6 py-12">
      <GridCross className="bottom-0 left-0" />
      <GridCross className="bottom-0 right-0" />

      <p className="mb-8 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
        Will be Trusted by teams at
      </p>

      <div className="marquee-mask w-full overflow-hidden">
        <div className="flex w-max animate-marquee items-center">
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>
    </section>
  );
}
