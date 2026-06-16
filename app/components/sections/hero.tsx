"use client";

import { motion, type Variants } from "motion/react";
import { TechButton } from "../buttons/tech-button";
import { GridCross } from "../layout/grid-cross";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="relative -mx-6 flex flex-col items-center border-b border-(--grid-line) px-6 py-28 text-center lg:py-36"
    >
      {/* crosses tie the hero band into the grid side-lines */}
      <GridCross className="bottom-0 left-0" />
      <GridCross className="bottom-0 right-0" />

      <motion.div
        variants={item}
        className="mb-7 inline-flex items-center gap-2 border border-(--grid-line) bg-white/2 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-white/45"
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--accent) opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-(--accent)" />
        </span>
        Available for new projects
      </motion.div>

      <motion.h1
        variants={item}
        className="max-w-3xl text-balance font-(family-name:--font-display) text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
      >
        I build websites that make clients say{" "}
        <span className="bg-linear-to-r from-[#6b8bff] to-(--accent) bg-clip-text text-transparent">
          “you’re hired.”
        </span>
      </motion.h1>

      <motion.p
        variants={item}
        className="mt-6 max-w-xl text-balance text-[15px] leading-relaxed text-white/60 sm:text-base"
      >
        Fast, polished, conversion-focused websites — designed and shipped
        end-to-end. From idea to launch, I make the web work for your business.
      </motion.p>

      <motion.div
        variants={item}
        className="mt-10 flex flex-wrap items-center justify-center gap-3"
      >
        <TechButton size="md">Book a demo</TechButton>
        <TechButton size="md">See my work</TechButton>
      </motion.div>
    </motion.section>
  );
}
