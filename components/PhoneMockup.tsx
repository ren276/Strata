"use client";

import { useEffect, useRef, useState } from "react";
import Spline from "@splinetool/react-spline";

export const PhoneMockup = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || !mockupRef.current) return;
      
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      
      // Calculate rotation based on cursor position (-10 to 10 degrees)
      setRotation({
        x: Number((y * -20).toFixed(2)),
        y: Number((x * 20).toFixed(2)),
      });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", () => setRotation({ x: 0, y: 0 }));
    }

    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", () => setRotation({ x: 0, y: 0 }));
      }
    };
  }, []);

  return (
    <section className="py-32 bg-[#0A0A0A] relative overflow-hidden" ref={containerRef}>
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full bg-[--color-accent] opacity-[0.05] blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h2 className="font-bebas text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-none">
            Designed for the 1% who actually show up.
          </h2>
          <p className="font-satoshi text-xl text-[--color-text-secondary] max-w-md mx-auto lg:mx-0">
            A premium, high-performance editor that doesn't feel like a spreadsheet.
          </p>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center perspective-[1000px]">
          <div
            ref={mockupRef}
            className="w-[300px] h-[600px] md:w-[350px] md:h-[700px] transition-transform duration-200 ease-out"
            style={{
              transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
              transformStyle: "preserve-3d"
            }}
          >
            <div className="w-full h-full relative z-20 drop-shadow-[0_0_30px_rgba(255,92,0,0.3)]">
              {process.env.NEXT_PUBLIC_SPLINE_PHONE ? (
                <Spline scene={process.env.NEXT_PUBLIC_SPLINE_PHONE} />
              ) : (
                <div className="w-full h-[600px] md:h-[700px] bg-[#111] rounded-[40px] border-[4px] border-[#333] shadow-2xl flex items-center justify-center text-xs font-space text-[--color-accent]">
                  [Phone Mockup Placeholder]
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
