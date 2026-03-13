"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Spline from "@splinetool/react-spline";
import { Suspense } from "react";

export const RunnerScroll = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const runnerRef = useRef<HTMLDivElement>(null);
  const textLeftRef = useRef<HTMLDivElement>(null);
  const textRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const matchMedia = gsap.matchMedia();

    matchMedia.add("(min-width: 768px)", () => {
      // Runner Animation (Left to Right)
      gsap.to(runnerRef.current, {
        x: "100vw",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 1.5,
        },
      });

      // Text Left Parallax
      gsap.to(textLeftRef.current, {
        y: -100,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "center center",
          scrub: true,
        },
      });

      // Text Right Parallax
      gsap.fromTo(
        textRightRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "center center",
            end: "bottom center",
            scrub: true,
          },
        }
      );
    });

    return () => matchMedia.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[150vh] bg-[#111111] overflow-hidden flex flex-col items-center"
    >
      {/* Background speed lines (CSS approach) */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none"
           style={{
             backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.05) 40px, rgba(255,255,255,0.05) 41px)"
           }}
      />

      <div className="sticky top-0 h-screen w-full flex items-center justify-between px-6 md:px-20 max-w-7xl mx-auto z-10">
        
        {/* Left Text */}
        <div ref={textLeftRef} className="w-1/3 z-20">
          <div className="font-bebas text-5xl md:text-7xl lg:text-8xl text-[--color-text-secondary] flex flex-col gap-4">
            <span className="opacity-100">Every rep.</span>
            <span className="opacity-60">Every mile.</span>
            <span className="opacity-30">Every drop of sweat.</span>
          </div>
        </div>

        {/* Right Text */}
        <div ref={textRightRef} className="w-1/3 text-right z-20 opacity-0">
          <h2 className="font-bebas text-5xl md:text-7xl lg:text-8xl text-white">
            Deserves to
            <br />
            be seen.
          </h2>
        </div>
      </div>

      {/* Runner Video Object */}
      <div
        ref={runnerRef}
        className="fixed top-[30%] -left-[500px] w-[500px] md:w-[800px] z-30 pointer-events-none drop-shadow-[0_20px_50px_rgba(255,92,0,0.3)]"
        style={{ willChange: "transform" }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-auto object-contain mix-blend-screen"
        >
          <source src="/videos/runner.webm" type="video/webm" />
          <source src="/videos/runner.mp4" type="video/mp4" />
          {/* Fallback for when no video is found */}
          <div className="w-full h-[400px] bg-white/5 rounded-full flex items-center justify-center text-[--color-accent] font-space text-[10px] tracking-widest uppercase border border-[--color-accent]/20">
            [ Video Runner Placeholder ]
          </div>
        </video>
      </div>
    </section>
  );
};
