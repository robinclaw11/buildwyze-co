"use client";

import { useInView } from "@/hooks/useInView";

const logos = [
  "Quantum Labs",
  "NovaTech",
  "ArcVentures",
  "PulseAI",
  "SynapseIO",
  "HexaCore",
  "FluxDynamics",
  "CloudNine",
];

export default function TrustedBy() {
  const { ref, isVisible } = useInView();

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="section-divider mb-20" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <p
          className={`text-center text-sm uppercase tracking-[0.2em] text-white/30 mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Trusted by forward-thinking companies
        </p>

        {/* Scrolling Logo Track */}
        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark-950 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark-950 to-transparent z-10" />

          <div className="flex animate-slide-right">
            {[...logos, ...logos].map((name, i) => (
              <div
                key={i}
                className="flex-shrink-0 mx-10 flex items-center gap-2 text-white/20 hover:text-white/40 transition-colors duration-500"
              >
                <div className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center">
                  <span className="text-xs font-bold">{name[0]}</span>
                </div>
                <span className="text-lg font-semibold whitespace-nowrap">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
