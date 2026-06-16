"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Spinner } from "./spinner";

const buttonCopy = {
  idle: "Join waitlist",
  loading: <Spinner size={16} color="rgba(255, 255, 255, 0.7)" />,
  success: "All set!",
} as const;

type ButtonState = keyof typeof buttonCopy;

export default function SmoothButton() {
  const [buttonState, setButtonState] = useState<ButtonState>("idle");

  return (
    <div className="flex justify-center px-10 py-[120px]">
      <div className="rounded-[10px] p-px bg-[linear-gradient(180deg,rgba(255,255,255,0.35)_0%,rgba(255,255,255,0.06)_100%)]">
        <button
          type="button"
          className="relative h-9 min-w-[156px] overflow-hidden rounded-[9px]  bg-[linear-gradient(180deg,#3d8b6a_0%,#2d6a4f_55%,#1b4332_100%)] px-4 text-[13px] font-medium tracking-[-0.01em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-1px_0_rgba(0,0,0,0.12)] transition-[transform,box-shadow,opacity] duration-200 ease-out enabled:hover:brightness-105 enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-85"
          disabled={buttonState !== "idle"}
          onClick={() => {
            setButtonState("loading");

            setTimeout(() => {
              setButtonState("success");
            }, 1750);

            setTimeout(() => {
              setButtonState("idle");
            }, 3500);
          }}
        >
          <span className="flex h-full w-full items-center justify-center [text-shadow:0_1px_1px_rgba(0,0,0,0.22)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={buttonState}
                initial={{ y: 6, opacity: 0, filter: "blur(2px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: -6, opacity: 0, filter: "blur(2px)" }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center justify-center"
              >
                {buttonCopy[buttonState]}
              </motion.span>
            </AnimatePresence>
          </span>
        </button>
      </div>
    </div>
  );
}
