"use client";

import { useState } from "react";
import { Check, ArrowRight, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MagnetizeButton } from "@/components/ui/magnetize-button";

export const BetaCapture = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    
    try {
      const res = await fetch("/api/beta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit form.");
      }
      
      setStatus("success");
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Something went wrong.");
      setStatus("error");
    }
  };

  return (
    <section id="beta" className="relative py-32 px-6 bg-[--color-background-secondary] overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] bg-[--color-accent] rounded-full mix-blend-screen filter blur-[180px] opacity-[0.06] pointer-events-none" />
      
      <div className="max-w-3xl mx-auto bg-[--color-accent] rounded-[2rem] p-8 md:p-16 text-center transform transition-transform hover:scale-[1.01] duration-500 shadow-[0_30px_60px_rgba(255,92,0,0.3)] relative z-10 overflow-hidden">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('/noise.svg')] mix-blend-overlay" />

        <h2 className="font-bebas text-5xl md:text-7xl text-white mb-4">
          Be first.
          <br />
          Run it before anyone else.
        </h2>
        
        <p className="font-satoshi text-white/90 text-lg md:text-xl mb-10 max-w-lg mx-auto">
          Strata is currently in private beta testing. Drop your email — we'll send you access directly.
        </p>

        <div className="max-w-md mx-auto h-[60px] relative">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="h-full flex items-center justify-center gap-3 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20 text-white font-satoshi text-lg font-medium"
              >
                <Check className="w-6 h-6" />
                You're on the list. 🔥 We'll hit you soon.
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubmit}
                className="h-full relative flex items-center bg-white rounded-xl shadow-xl overflow-hidden focus-within:ring-4 ring-white/30 transition-shadow"
              >
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-full px-6 bg-transparent text-black font-satoshi outline-none placeholder:text-gray-400"
                  disabled={status === "loading"}
                />
                <MagnetizeButton
                  type="submit"
                  disabled={status === "loading"}
                  variant="primary"
                  particleCount={10}
                  className="h-full px-6 bg-[#0A0A0A] border-none rounded-none w-auto min-w-[140px]"
                >
                  {status === "loading" ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      Get Access <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </MagnetizeButton>
              </motion.form>
            )}
          </AnimatePresence>
          
          {status === "error" && (
            <p className="text-white mt-2 font-satoshi text-sm absolute w-full text-center">
              {errorMsg}
            </p>
          )}
        </div>

        <p className="mt-6 font-space text-[10px] sm:text-xs text-white/70 uppercase tracking-widest">
          No spam. No noise. Just your beta invite.
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> | </span> 
           Or reach us directly at hello@strata.app
        </p>
      </div>
    </section>
  );
};
