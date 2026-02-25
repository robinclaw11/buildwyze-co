"use client";

import { useInView } from "@/hooks/useInView";

interface Feature {
  title: string;
  description: string;
}

interface CapabilityPageProps {
  label: string;
  title: string;
  highlight: string;
  description: string;
  features: Feature[];
  gradient?: string;
}

export default function CapabilityPage({ label, title, highlight, description, features, gradient = "from-violet-500/20 to-cyan-500/20" }: CapabilityPageProps) {
  const { ref: heroRef, isVisible: heroVisible } = useInView();
  const { ref: featRef, isVisible: featVisible } = useInView();

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-28" ref={heroRef}>
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br ${gradient} rounded-full blur-[150px] opacity-30 pointer-events-none`} />
        <div className={`max-w-4xl mx-auto px-6 text-center transition-all duration-700 ${heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <p className="text-sm uppercase tracking-[0.2em] text-violet-400 mb-4">{label}</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            {title} <span className="gradient-text">{highlight}</span>
          </h1>
          <p className="text-white/40 text-lg max-w-2xl mx-auto leading-relaxed">{description}</p>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-20" ref={featRef}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className={`glass-card rounded-2xl p-8 lg:p-10 transition-all duration-700 ${featVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${(i + 1) * 150}ms` }}
              >
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-5">
                  <span className="text-violet-400 font-bold text-sm">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-white/40 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
