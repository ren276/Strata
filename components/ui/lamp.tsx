"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const LampContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "relative flex min-h-screen w-full flex-col items-center overflow-hidden bg-[#0A0A0A] z-0",
        className
      )}
    >
      {/* ── Lamp glow — anchored at the very top of the container ── */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-[420px] flex items-start justify-center z-0">
        {/* Left conic */}
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={{ delay: 0.1, duration: 0.8, ease: "easeInOut" }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute top-0 right-1/2 h-72 overflow-visible w-[30rem] bg-gradient-conic from-orange-500 via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top]"
        >
          <div className="absolute w-[100%] left-0 bg-[#0A0A0A] h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
          <div className="absolute w-40 h-[100%] left-0 bg-[#0A0A0A] bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
        </motion.div>

        {/* Right conic */}
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={{ delay: 0.1, duration: 0.8, ease: "easeInOut" }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute top-0 left-1/2 h-72 w-[30rem] bg-gradient-conic from-transparent via-transparent to-orange-500 text-white [--conic-position:from_290deg_at_center_top]"
        >
          <div className="absolute w-40 h-[100%] right-0 bg-[#0A0A0A] bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute w-[100%] right-0 bg-[#0A0A0A] h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>

        {/* Horizontal beam line — sits right at top:0 */}
        <motion.div
          initial={{ width: "15rem", opacity: 0 }}
          whileInView={{ width: "30rem", opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.8, ease: "easeInOut" }}
          className="absolute top-0 left-1/2 -translate-x-1/2 z-50 h-[2px] w-[30rem] bg-orange-400 shadow-[0_0_20px_8px_rgba(255,130,0,0.6)]"
        />

        {/* Central bright orb behind navbar */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30 h-40 w-[24rem] rounded-full bg-orange-500 opacity-20 blur-3xl" />

        {/* Diffuse glow spreading down */}
        <motion.div
          initial={{ width: "8rem", opacity: 0 }}
          whileInView={{ width: "20rem", opacity: 0.6 }}
          transition={{ delay: 0.1, duration: 0.8, ease: "easeInOut" }}
          className="absolute top-2 left-1/2 -translate-x-1/2 z-20 h-28 rounded-full bg-orange-400 blur-2xl"
        />

        {/* Fade at bottom so glow doesn't bleed into content too harshly */}
        <div className="absolute bottom-0 left-0 right-0 h-48 z-10 [mask-image:linear-gradient(to_bottom,transparent,#0A0A0A)]" style={{ background: '#0A0A0A' }} />
      </div>

      {/* ── Content — sits normally below the lamp, centered ── */}
      <div className="relative z-10 flex flex-col items-center w-full flex-1 justify-center pt-20 pb-10">
        {children}
      </div>
    </div>
  );
};
