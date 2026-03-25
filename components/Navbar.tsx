"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MagnetizeButton } from "@/components/ui/magnetize-button";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0A0A]/70 backdrop-blur-md border-b border-[rgba(255,92,0,0.15)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image 
            src="/images/runova-logo.png" 
            alt="Runova App Icon" 
            width={36} 
            height={36} 
            className="w-9 h-9 object-contain group-hover:scale-105 transition-transform"
            unoptimized
          />
          <span className="font-bebas text-3xl tracking-widest text-white group-hover:text-[--color-accent] transition-colors pt-1 hidden sm:inline-block">
            RUNOVA
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8">
          {["Features", "How It Works", "Beta"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase().replace(/ /g, "-")}`}
              className="font-satoshi text-sm uppercase tracking-wider text-[--color-text-secondary] hover:text-white transition-colors"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link href="#beta">
          <MagnetizeButton
            variant="primary"
            particleCount={8}
            className="px-6 py-2.5 rounded-md text-sm h-auto"
          >
            Get Beta Access
          </MagnetizeButton>
        </Link>
      </div>

      {/* Tailwind classes for custom animations we need to add to globals.css if necessary, though hover:shadow is enough for CTA glow */}
    </motion.header>
  );
};
