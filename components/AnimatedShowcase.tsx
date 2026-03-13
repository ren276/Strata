"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Activity, MapPin, FastForward, Heart } from "lucide-react";

export const AnimatedShowcase = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textLeftRef = useRef<HTMLDivElement>(null);
  const textRightRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const matchMedia = gsap.matchMedia();

    matchMedia.add("(min-width: 768px)", () => {
      if (!containerRef.current || !textLeftRef.current || !textRightRef.current || !cardsRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      // Text Left Parallax (slides up and fades out)
      tl.to(
        textLeftRef.current,
        {
          y: -150,
          opacity: 0,
          ease: "none",
        },
        0
      );

      // Text Right Parallax (slides up from below and fades in)
      tl.fromTo(
        textRightRef.current,
        { y: 150, opacity: 0 },
        {
          y: -50,
          opacity: 1,
          ease: "none",
        },
        0
      );

      // Cards Parallax (floating up from bottom to top)
      const cards = cardsRef.current.children;
      gsap.utils.toArray(cards).forEach((card: any, i) => {
        // Different speeds and end positions for depth
        const yEnd = i % 2 === 0 ? -100 : -150; 
        const rotate = i % 2 === 0 ? 8 : -8;
        
        tl.fromTo(
          card,
          { y: "100vh", rotation: rotate / 2, opacity: 0 },
          {
            y: `${yEnd}vh`,
            rotation: rotate,
            opacity: 1,
            ease: "none",
          },
          0
        );
      });
    });

    return () => matchMedia.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[150vh] bg-[#0A0A0A] overflow-hidden"
    >
      {/* Background Color Orbs for Vibrancy */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-[--color-accent] rounded-full mix-blend-screen filter blur-[120px] opacity-[0.12] pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-yellow-500 rounded-full mix-blend-screen filter blur-[150px] opacity-[0.08] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-orange-600 rounded-full mix-blend-screen filter blur-[150px] opacity-[0.05] pointer-events-none" />

      {/* Kinetic Particles / Floating Dust */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-white/10 blur-[1px]"
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              opacity: Math.random() * 0.5,
              animation: `float ${Math.random() * 10 + 10}s linear infinite`,
              animationDelay: `-${Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          20% { opacity: 0.5; }
          80% { opacity: 0.5; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
      `}</style>

      {/* Background Grid */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
           style={{
             backgroundImage: "radial-gradient(circle at center, rgba(255,122,41,0.2) 0%, transparent 70%), linear-gradient(rgba(255,150,100,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,150,100,0.05) 1px, transparent 1px)",
             backgroundSize: "100% 100%, 60px 60px, 60px 60px"
           }}
      />

      <div className="sticky top-0 h-screen w-full flex items-center justify-between px-6 md:px-20 max-w-7xl mx-auto z-10">
        
        {/* Left Text */}
        <div ref={textLeftRef} className="w-1/2 z-20 pointer-events-none">
          <div className="font-bebas text-6xl md:text-8xl lg:text-[110px] leading-[0.85] text-[--color-text-secondary] flex flex-col gap-4">
            <span className="opacity-100 uppercase">Every rep.</span>
            <span className="opacity-60 uppercase">Every mile.</span>
            <span className="opacity-30 uppercase">Every drop.</span>
          </div>
        </div>

        {/* Right Text */}
        <div ref={textRightRef} className="absolute right-6 md:right-20 top-1/2 -translate-y-1/2 z-20 opacity-0 pointer-events-none text-right">
          <h2 className="font-bebas text-6xl md:text-8xl lg:text-[110px] leading-[0.85] text-white">
            Deserves
            <br />
            <span className="text-[--color-accent]">to be seen.</span>
          </h2>
        </div>

        {/* Floating Cards / Avatars */}
        <div ref={cardsRef} className="absolute inset-0 z-15 pointer-events-none">
          
          {/* Card 1: Avatar/Pace */}
          <div className="absolute top-[60%] left-[65%] md:left-[60%] w-[240px] bg-[#1E1E1E]/80 backdrop-blur-xl border border-[--color-accent]/50 rounded-2xl p-4 shadow-[0_10px_40px_rgba(255,92,0,0.15)]">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[--color-accent] to-yellow-500 overflow-hidden shadow-inner" />
              <div>
                <div className="font-clash text-white font-medium text-sm">Morning 10K</div>
                <div className="font-space text-[10px] text-[--color-accent] tracking-wider">4:30 /KM</div>
              </div>
            </div>
            <div className="h-2 bg-[#0A0A0A] rounded-full overflow-hidden">
              <div className="w-[85%] h-full bg-gradient-to-r from-[--color-accent] to-yellow-500" />
            </div>
          </div>

          {/* Card 2: Map/Route */}
          <div className="absolute top-[70%] left-[50%] md:left-[45%] w-[200px] bg-[#1E1E1E]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
             <div className="flex items-center gap-3 mb-2 text-white">
               <MapPin className="w-5 h-5 text-gray-400" />
               <span className="font-satoshi font-semibold text-lg">Route 66</span>
             </div>
             <div className="text-3xl font-bebas text-[--color-text-secondary] mb-1">12.4<span className="text-xl">MI</span></div>
             <div className="w-full h-16 rounded-lg bg-[#0A0A0A] mt-3 relative overflow-hidden flex items-center justify-center border border-white/5">
                {/* SVG Route Line */}
                <svg viewBox="0 0 100 40" className="w-full h-full stroke-[--color-accent] stroke-2 fill-none stroke-[round]" style={{filter: 'drop-shadow(0 0 8px rgba(255,92,0,0.6))'}}>
                  <path d="M5,35 Q20,10 40,25 T70,10 T95,20" />
                </svg>
             </div>
          </div>

          {/* Card 3: Heart Rate */}
          <div className="absolute top-[85%] left-[85%] md:left-[85%] w-[160px] bg-[#0A0A0A]/90 backdrop-blur-xl border border-red-500/30 rounded-full p-3 flex items-center justify-center gap-3 shadow-[0_10px_40px_rgba(220,38,38,0.3)]">
            <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
              <Heart className="w-5 h-5 text-red-500 fill-red-500/40 animate-pulse" />
            </div>
            <div>
              <div className="font-bebas text-2xl leading-none text-white">164 <span className="text-sm text-gray-400">BPM</span></div>
            </div>
          </div>

          {/* Card 4: Action/Motion */}
          <div className="absolute top-[95%] left-[45%] md:left-[50%] w-[280px] bg-[#1A1A1A] rounded-3xl p-5 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
             <div className="absolute -right-10 -top-10 w-32 h-32 bg-[--color-accent] rounded-full blur-[50px] opacity-30" />
             <div className="flex justify-between items-end mb-4 relative z-10">
               <div className="w-14 h-14 bg-white rounded-2xl rotate-3 flex items-center justify-center shadow-lg">
                  <FastForward className="w-7 h-7 text-black translate-x-[2px]" />
               </div>
               <div className="text-right">
                 <div className="font-space text-[10px] text-gray-400 uppercase tracking-widest mb-1">Elevation Gain</div>
                 <div className="font-clash text-2xl text-white font-semibold">412m <Activity className="w-4 h-4 inline text-green-400 mb-1" /></div>
               </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};
