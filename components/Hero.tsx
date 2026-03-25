"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { MagnetizeButton } from "@/components/ui/magnetize-button";

const heroText = "YOUR RUN. YOUR STORY. NO FILTER NEEDED.".split(" ");

export const Hero = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center bg-[#0A0A0A] overflow-hidden pt-20">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] bg-[--color-accent] rounded-full mix-blend-screen filter blur-[150px] opacity-[0.08] pointer-events-none" />
      <div className="absolute -top-[10%] -left-[10%] w-[40vw] h-[40vw] bg-yellow-500 rounded-full mix-blend-screen filter blur-[150px] opacity-[0.04] pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 flex flex-col items-center text-center">
        {/* Beta Label */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.2 }}
           className="inline-block px-3 py-1 mb-8 border border-[--color-accent]/30 rounded-full font-space text-xs tracking-widest text-[--color-accent] bg-[--color-accent]/10 backdrop-blur-sm"
        >
          CURRENTLY IN BETA
        </motion.div>

        {/* Staggered H1 */}
        <h1 className="font-bebas text-6xl md:text-7xl lg:text-[100px] leading-[0.9] tracking-wide text-white mb-8 flex flex-wrap justify-center gap-x-4 md:gap-x-6 max-w-4xl">
          {heroText.map((word, i) => (
            <motion.span
              key={i}
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1] as any,
                delay: i * 0.1 + 0.3,
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="font-satoshi text-lg md:text-xl text-[--color-text-secondary] max-w-[500px] mb-12"
        >
          Runova turns your Strava activities into cinema-level stories.
          Built for athletes who create.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <Link href="#beta">
            <MagnetizeButton
              variant="primary"
              particleCount={14}
              className="px-8 py-4 rounded-lg min-w-[200px] text-base h-auto"
            >
              Request Beta Access
            </MagnetizeButton>
          </Link>
          <Link href="#how-it-works">
            <MagnetizeButton
              variant="ghost"
              particleCount={8}
              className="px-8 py-4 rounded-lg min-w-[180px] text-base h-auto"
            >
              See How It Works <span className="inline-block ml-1 animate-bounce">↓</span>
            </MagnetizeButton>
          </Link>
        </motion.div>

        {/* App Logo preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.7, scale: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-16 flex items-center gap-4 opacity-70 hover:opacity-100 transition-opacity cursor-default"
        >
          <Image
            src="/images/runova-logo.png"
            alt="Runova App Icon"
            width={44}
            height={44}
            className="w-11 h-11 rounded-2xl shadow-[0_0_25px_rgba(255,92,0,0.3)]"
            unoptimized
          />
          <div className="text-left">
            <div className="font-bebas text-2xl text-white tracking-widest leading-none">RUNOVA</div>
            <div className="font-space text-[10px] text-[--color-accent] tracking-widest uppercase">for strava athletes</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[--color-text-secondary] flex flex-col items-center gap-2"
      >
        <span className="font-space text-[10px] tracking-widest uppercase text-white/50">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-white/50" />
      </motion.div>
    </section>
  );
};
