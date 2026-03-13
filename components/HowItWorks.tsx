"use client";

import { motion } from "framer-motion";
import { Link2, Sparkles, Rocket } from "lucide-react";
import Image from "next/image";

const steps = [
  {
    icon: Link2,
    title: "Connect Strava",
    desc: "One-tap OAuth. Your activities appear instantly.",
  },
  {
    icon: Sparkles,
    title: "Edit Your Story",
    desc: "Drag stats, pick filters, add your personal style.",
  },
  {
    icon: Rocket,
    title: "Post & Flex",
    desc: "Export to Stories in one tap. Let them see the work.",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-32 px-6 bg-[#080808] relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[40vw] h-[40vw] bg-[--color-accent] rounded-full mix-blend-screen filter blur-[150px] opacity-[0.03] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[30vw] h-[30vw] bg-yellow-400 rounded-full mix-blend-screen filter blur-[150px] opacity-[0.02] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-24 text-center">
          <h2 className="font-bebas text-5xl md:text-6xl lg:text-7xl text-white mb-4">
            Three steps.
            <br />
            <span className="text-[--color-accent]">Zero excuses.</span>
          </h2>
        </div>

        <div className="relative flex flex-col md:flex-row justify-between items-start gap-12 md:gap-4">
          
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[2px] z-0">
            <svg width="100%" height="2" className="overflow-visible">
              <motion.line
                x1="0"
                y1="0"
                x2="100%"
                y2="0"
                stroke="rgba(255,92,0,0.3)"
                strokeWidth="2"
                strokeDasharray="8 8"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </svg>
          </div>

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 + 0.3 }}
              className="relative z-10 flex flex-col items-center text-center max-w-[300px] mx-auto"
            >
              <div className="w-16 h-16 rounded-full bg-[--color-ui-dark] border border-[rgba(255,92,0,0.4)] flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(255,110,0,0.2)] group-hover:shadow-[0_0_30px_rgba(255,92,0,0.4)] transition-all">
                <step.icon className="w-7 h-7 text-[--color-accent]" />
              </div>
              
              <h3 className="font-clash text-2xl font-semibold text-white mb-3 tracking-wide">
                {step.title}
              </h3>
              
              <p className="font-satoshi text-[--color-text-secondary] leading-relaxed mb-4">
                {step.desc}
              </p>

              {idx === 0 && (
                <div className="mt-2 relative">
                  <Image 
                    src="/images/connect-with-strava.png" 
                    alt="Connect with Strava" 
                    width={180} 
                    height={35} 
                    className="object-contain drop-shadow-[0_5px_15px_rgba(255,92,0,0.2)]"
                    unoptimized
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
