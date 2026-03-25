import { Github, Instagram, Twitter } from "lucide-react";
import Image from "next/image";

export const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-black pt-20 pb-10 border-t border-[--color-ui-dark]">
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center justify-center gap-8">
        <div className="flex items-center gap-6">
          <a
            href="#"
            className="text-[--color-text-secondary] hover:text-[--color-accent] transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="text-[--color-text-secondary] hover:text-[--color-accent] transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="text-[--color-text-secondary] hover:text-[--color-accent] transition-colors"
            aria-label="Twitter/X"
          >
            <Twitter className="w-5 h-5" />
          </a>
        </div>

        <div className="flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity">
          <Image 
            src="/images/powered-by-strava-white.png" 
            alt="Powered by Strava" 
            width={150} 
            height={29} 
            className="h-[24px] w-auto object-contain"
            unoptimized
          />
        </div>

        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-xs font-space text-[--color-text-secondary]">
          <span>© 2025 Runova. All rights reserved.</span>
          <span className="hidden md:inline">·</span>
          <span>Made by Sandesh Verma with ❤️ and sweat.</span>
        </div>
      </div>

      {/* Large faint background text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none w-full overflow-hidden flex justify-center opacity-[0.03]">
        <span className="font-bebas text-[20vw] leading-none text-white whitespace-nowrap">
          RUNOVA
        </span>
      </div>
    </footer>
  );
};
