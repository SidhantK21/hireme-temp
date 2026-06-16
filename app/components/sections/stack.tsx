"use client";

import { motion } from "motion/react";

const stack = [
  { id: "01", name: "Next.js", role: "React framework" },
  { id: "02", name: "React", role: "UI library" },
  { id: "03", name: "TypeScript", role: "Type-safe code" },
  { id: "04", name: "Tailwind CSS", role: "Styling system" },
  { id: "05", name: "Motion", role: "Animation & interaction" },
  { id: "06", name: "Node.js", role: "Backend & APIs" },
];

export function Stack() {
  return (
    <section className="relative -mx-6 border-b border-(--grid-line) py-20 lg:py-24">

      <div className="mb-12 flex flex-col  px-6 ">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
          // The stack
        </p>
        <h2 className="max-w-xl text-balance font-(family-name:--font-display) text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Tech I use to build 
        </h2>
        <p className="max-w-xl text-balance font-(family-name:--font-display) text-3xl font-semibold text-gray-400 sm:text-base">I use the modern and efficient stack that is needed for the </p>
      </div>

      <div className="relative border-t border-(--grid-line)">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="group relative border-b border-(--grid-line) p-6 transition-colors hover:bg-white/2 sm:odd:border-r lg:nth-[3n+1]:border-r lg:nth-[3n+2]:border-r lg:nth-[3n]:border-r-0"
            >
              <span className="font-mono text-[11px] tracking-[0.2em] text-white/30">
                {tech.id}
              </span>
              <h3 className="mt-4 font-(family-name:--font-display) text-xl font-semibold text-white">
                {tech.name}
              </h3>
              <p className="mt-1 text-sm text-white/50">{tech.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
