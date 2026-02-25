"use client";

import { useInView } from "@/hooks/useInView";
import { useEffect, useState } from "react";

const stats = [
  { value: 150, suffix: "+", label: "Automations Deployed" },
  { value: 99.9, suffix: "%", label: "System Uptime", decimals: 1 },
  { value: 40, suffix: "%", label: "Avg Cost Reduction" },
  { value: 3, suffix: "x", label: "Faster Operations" },
];

function AnimatedNumber({ value, suffix, decimals = 0, animate }: { value: number; suffix: string; decimals?: number; animate: boolean }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!animate) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      if (step >= steps) {
        setCurrent(value);
        clearInterval(timer);
      } else {
        setCurrent(step * increment);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [animate, value]);

  return (
    <span>
      {decimals > 0 ? current.toFixed(decimals) : Math.round(current)}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const { ref, isVisible } = useInView();

  return (
    <section id="results" className="relative py-28" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-violet-500/[0.02] via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-20 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-sm uppercase tracking-[0.2em] text-violet-400 mb-4">
            Results
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Numbers That{" "}
            <span className="gradient-text">Speak Volumes</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`glass-card rounded-2xl p-8 text-center transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${(i + 1) * 150}ms` }}
            >
              <div className="text-4xl lg:text-5xl font-extrabold gradient-text mb-3">
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  animate={isVisible}
                />
              </div>
              <p className="text-white/40 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
