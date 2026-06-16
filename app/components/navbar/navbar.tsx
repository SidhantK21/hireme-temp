"use client";

import { motion } from "motion/react";
import { TechButton } from "../buttons/tech-button";

type NavItem = { label: string; caret?: boolean };

const navItems: NavItem[] = [
  { label: "Features", caret: true },
  { label: "Solutions", caret: true },
  { label: "Resources", caret: true },
  { label: "Pricing" },
  { label: "Careers" },
];

function Caret() {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      className="mt-px text-white/40"
      aria-hidden
    >
      <path
        d="M2.5 4L5 6.5L7.5 4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <span className="grid h-6 w-6 place-items-center rounded-[6px] bg-white text-[13px] font-bold text-black">
        h
      </span>
      <span className="text-[15px] font-semibold tracking-tight text-white">
        hireme
      </span>
    </div>
  );
}

export const Navbar = () => {
  return (
    <div className="flex h-(--grid-nav-height) w-full items-center px-6">
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="flex h-16 w-full items-center justify-between"
      >
        <div className="flex items-center gap-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.35 }}
          >
            <Logo />
          </motion.div>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item, index) => (
              <motion.button
                key={item.label}
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.18 + index * 0.05, duration: 0.28 }}
                className="flex items-center gap-1 rounded-md px-3 py-2 text-[13px] font-medium text-white/70 transition-colors hover:text-white"
              >
                {item.label}
                {item.caret && <Caret />}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.36, duration: 0.35 }}
          >
            <TechButton size="sm">Book a demo</TechButton>
          </motion.div>
        </div>
      </motion.nav>
    </div>
  );
};
