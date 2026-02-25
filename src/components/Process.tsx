"use client";

import { useInView } from "@/hooks/useInView";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We audit your current operations, identify bottlenecks, and map every process that can be automated. No assumptions — just data.",
    detail: "1-2 Weeks",
    color: "violet",
  },
  {
    number: "02",
    title: "Architecture",
    description:
      "We design the system blueprint — choosing the right AI models, automation tools, and integration points tailored to your workflows.",
    detail: "1-2 Weeks",
    color: "cyan",
  },
  {
    number: "03",
    title: "Engineering",
    description:
      "We build, test, and refine your automation infrastructure. Every system is stress-tested before it touches your live operations.",
    detail: "4-8 Weeks",
    color: "purple",
  },
  {
    number: "04",
    title: "Launch & Scale",
    description:
      "We deploy to production, monitor performance, and continuously optimize. Your systems get smarter over time, not stale.",
    detail: "Ongoing",
    color: "amber",
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string; glow: string }> = {
  violet: {
    bg: "bg-violet-500/10",
    text: "text-violet-400",
    border: "border-violet-500/20",
    glow: "shadow-violet-500/10",
  },
  cyan: {
    bg: "bg-cyan-500/10",
    text: "text-cyan-400",
    border: "border-cyan-500/20",
    glow: "shadow-cyan-500/10",
  },
  purple: {
    bg: "bg-purple-500/10",
    text: "text-purple-400",
    border: "border-purple-500/20",
    glow: "shadow-purple-500/10",
  },
  amber: {
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    border: "border-amber-500/20",
    glow: "shadow-amber-500/10",
  },
};

export default function Process() {
  const { ref, isVisible } = useInView();

  return (
    <section id="process" className="relative py-28" ref={ref}>
      <div className="section-divider mb-28" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-20 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-sm uppercase tracking-[0.2em] text-violet-400 mb-4">
            How We Work
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            A Proven Path to{" "}
            <span className="gradient-text">Operational AI</span>
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            Every engagement follows our battle-tested methodology. Predictable
            timelines, transparent progress, measurable outcomes.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/20 via-cyan-500/20 to-purple-500/20 hidden md:block" />

          <div className="space-y-12 lg:space-y-20">
            {steps.map((step, i) => {
              const colors = colorMap[step.color];
              const isEven = i % 2 === 0;

              return (
                <div
                  key={step.number}
                  className={`relative flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-16 transition-all duration-700 ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  } ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"}`}
                  style={{ transitionDelay: `${(i + 1) * 200}ms` }}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isEven ? "lg:text-right" : "lg:text-left"}`}>
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${colors.bg} ${colors.border} border mb-4`}
                    >
                      <span className={`text-xs font-bold ${colors.text}`}>
                        {step.detail}
                      </span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-white/40 leading-relaxed max-w-md inline-block">
                      {step.description}
                    </p>
                  </div>

                  {/* Number Circle */}
                  <div className="relative flex-shrink-0 order-first lg:order-none">
                    <div
                      className={`w-16 h-16 rounded-2xl ${colors.bg} ${colors.border} border flex items-center justify-center shadow-lg ${colors.glow}`}
                    >
                      <span className={`text-xl font-bold ${colors.text}`}>
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="flex-1 hidden lg:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
