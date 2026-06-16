"use client";

import { motion } from "motion/react";
import { Navbar } from "../components/navbar/navbar";
import { PageGrid, GridSection } from "../components/layout/page-grid";
import { Hero } from "../components/sections/hero";
import { TrustedBy } from "../components/sections/trusted-by";
import { Stack } from "../components/sections/stack";

function AnnouncementBar() {
  return (
    <motion.a
      href="#"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group relative z-30 flex w-full items-center justify-center gap-2 bg-(--accent) px-4 py-2.5 text-center text-[13px] font-medium text-white"
    >
      <span>June 23rd Fireside Chat | The Hiring Playbook | Register Here</span>
      <span className="transition-transform group-hover:translate-x-0.5" aria-hidden>
        →
      </span>
    </motion.a>
  );
}

export const LandingPage = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />

      <PageGrid>
        <GridSection className="px-0">
          <Navbar />
        </GridSection>

        <GridSection divider={false}>
          <Hero />
        </GridSection>

        <GridSection divider={false}>
          <TrustedBy />
        </GridSection>

        <GridSection divider={false}>
          <Stack />
        </GridSection>
      </PageGrid>
    </div>
  );
};
