"use client";

import { motion } from "framer-motion";
import { RefreshCw, Paintbrush, Share, Zap, Shield, WifiOff } from "lucide-react";

const features = [
  {
    icon: RefreshCw,
    title: "Strava Sync",
    desc: "Auto-pulls your runs, rides, and swims. No manual import ever.",
  },
  {
    icon: Paintbrush,
    title: "Creative Editor",
    desc: "Overlays, stat badges, filters — make your activity art.",
  },
  {
    icon: Share,
    title: "One-Tap Share",
    desc: "Export straight to Instagram Stories. Done in 3 seconds.",
  },
  {
    icon: Zap,
    title: "60fps Smooth",
    desc: "Jetpack Compose UI. Zero lag. Zero jank.",
  },
  {
    icon: Shield,
    title: "Secure by Design",
    desc: "Your data never leaves without your permission. Encrypted end-to-end.",
  },
  {
    icon: WifiOff,
    title: "Offline Ready",
    desc: "Works on dead zones. Syncs when you're back.",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as any } },
};

export const Features = () => {
  return (
    <section id="features" className="relative py-32 px-6 bg-[--color-background] overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-[--color-accent] rounded-full mix-blend-screen filter blur-[150px] opacity-[0.04] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-yellow-500 rounded-full mix-blend-screen filter blur-[150px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <p className="font-space text-sm tracking-widest text-[--color-accent] font-medium mb-4">
            WHAT RUNOVA DOES
          </p>
          <h2 className="font-clash text-4xl md:text-5xl lg:text-6xl font-semibold text-white max-w-2xl leading-[1.1]">
            Built different.
            <br />
            For athletes who post different.
          </h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="group relative p-8 rounded-2xl bg-[--color-background-secondary] border border-[rgba(255,92,0,0.25)] transition-all duration-300 hover:border-[rgba(255,92,0,0.7)] hover:shadow-[0_0_40px_rgba(255,92,0,0.1)] overflow-hidden"
            >
              {/* Subtle orange accent top left */}
              <div className="absolute top-0 left-0 w-24 h-24 bg-[--color-accent] opacity-[0.05] blur-3xl group-hover:opacity-20 pointer-events-none transition-opacity duration-500" />
              
              <div className="w-12 h-12 rounded-full bg-[--color-ui-dark] flex items-center justify-center mb-6 text-[--color-accent] shadow-[0_0_15px_rgba(255,92,0,0.2)] group-hover:shadow-[0_0_25px_rgba(255,92,0,0.4)] transition-shadow">
                <feature.icon className="w-6 h-6" />
              </div>
              
              <h3 className="font-clash text-xl font-medium text-white mb-3 group-hover:text-[--color-accent] transition-colors">
                {feature.title}
              </h3>
              
              <p className="font-satoshi text-[--color-text-secondary] leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
