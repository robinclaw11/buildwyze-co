"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden dot-grid">
      {/* Background Orbs */}
      <div className="orb orb-violet w-[500px] h-[500px] -top-48 -left-48 animate-pulse-glow" />
      <div className="orb orb-cyan w-[400px] h-[400px] top-1/3 -right-32 animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      <div className="orb orb-purple w-[300px] h-[300px] bottom-20 left-1/4 animate-pulse-glow" style={{ animationDelay: "3s" }} />

      {/* Grid Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/10 to-transparent" />
        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-transparent via-violet-500/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-20 text-center">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/20 bg-violet-500/5 mb-8 transition-all duration-1000 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
          <span className="text-sm text-violet-300 font-medium">
            AI-Powered Automation Agency
          </span>
        </div>

        {/* Headline */}
        <h1
          className={`text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-[1.05] tracking-tight mb-8 transition-all duration-1000 delay-150 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          We Engineer Systems
          <br />
          <span className="gradient-text">That Think, Decide</span>
          <br />
          & Execute
        </h1>

        {/* Subtext */}
        <p
          className={`text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed font-light transition-all duration-1000 delay-300 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Buildwyze designs and deploys AI-powered automation infrastructure
          that transforms how businesses operate — from manual chaos to
          autonomous precision.
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <a href="#contact" className="btn-primary text-base">
            Book a Discovery Call
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
          <a href="#services" className="btn-secondary text-base">
            See What We Build
          </a>
        </div>

        {/* Scroll Indicator */}
        <div
          className={`mt-20 transition-all duration-1000 delay-700 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-2 text-white/20">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
