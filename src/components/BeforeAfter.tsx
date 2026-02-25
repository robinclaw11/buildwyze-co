"use client";

import { useInView } from "@/hooks/useInView";

const before = [
  { icon: "⏱", text: "Manual approvals taking hours" },
  { icon: "😩", text: "Missed follow-ups and dropped leads" },
  { icon: "🔀", text: "Fragmented tools with no integration" },
  { icon: "❌", text: "Human errors in repetitive tasks" },
  { icon: "📊", text: "Decisions based on gut feeling" },
];

const after = [
  { icon: "⚡", text: "Instant automated approvals" },
  { icon: "🎯", text: "Zero missed follow-ups, guaranteed" },
  { icon: "🔗", text: "Unified system, single source of truth" },
  { icon: "✅", text: "Flawless execution, every time" },
  { icon: "🧠", text: "AI-driven decisions backed by data" },
];

export default function BeforeAfter() {
  const { ref, isVisible } = useInView();

  return (
    <section className="relative py-28" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-sm uppercase tracking-[0.2em] text-violet-400 mb-4">
            The Transformation
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            From <span className="text-white/40">Manual Chaos</span> to{" "}
            <span className="gradient-text">Autonomous Precision</span>
          </h2>
        </div>

        {/* Before / After Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Before */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="glass-card rounded-2xl p-8 border-red-500/10 hover:border-red-500/20">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                  <span className="text-red-400 text-lg">✕</span>
                </div>
                <h3 className="text-xl font-semibold text-red-400/80">
                  Before Buildwyze
                </h3>
              </div>
              <div className="space-y-4">
                {before.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-3 rounded-xl bg-white/[0.02] border border-white/[0.03]"
                  >
                    <span className="text-xl mt-0.5">{item.icon}</span>
                    <span className="text-white/50 leading-relaxed">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* After */}
          <div
            className={`transition-all duration-700 delay-400 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="glass-card rounded-2xl p-8 gradient-border glow-violet">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center">
                  <span className="text-violet-400 text-lg">✓</span>
                </div>
                <h3 className="text-xl font-semibold gradient-text-warm">
                  After Buildwyze
                </h3>
              </div>
              <div className="space-y-4">
                {after.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-3 rounded-xl bg-violet-500/[0.03] border border-violet-500/10"
                  >
                    <span className="text-xl mt-0.5">{item.icon}</span>
                    <span className="text-white/70 leading-relaxed">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
