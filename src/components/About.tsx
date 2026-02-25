"use client";

import { useInView } from "@/hooks/useInView";

const values = [
  {
    title: "Engineering-First",
    description: "We don't just consult. We build production-grade systems that run reliably at scale.",
  },
  {
    title: "Outcome-Obsessed",
    description: "Every project starts with a measurable business outcome. If we can't quantify the impact, we don't build it.",
  },
  {
    title: "Radically Honest",
    description: "We'll tell you if AI isn't right for your use case. Our reputation matters more than a contract.",
  },
];

export default function About() {
  const { ref, isVisible } = useInView();

  return (
    <section id="about" className="relative py-28" ref={ref}>
      <div className="section-divider mb-28" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <p className="text-sm uppercase tracking-[0.2em] text-violet-400 mb-4">
              About Us
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              We&apos;re Not Another{" "}
              <span className="gradient-text">AI Agency</span>
            </h2>
            <p className="text-white/40 text-lg leading-relaxed mb-8">
              Buildwyze is a specialized automation engineering firm. We sit at
              the intersection of AI, automation, and operational design — building
              the intelligent infrastructure that modern businesses need to scale
              without scaling headcount.
            </p>
            <p className="text-white/30 leading-relaxed">
              Founded by engineers who spent years watching companies drown in
              manual processes, we exist to prove that most operational work
              shouldn&apos;t require a human at all.
            </p>
          </div>

          {/* Right - Values */}
          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            {values.map((value, i) => (
              <div
                key={value.title}
                className="glass-card rounded-2xl p-7"
                style={{ transitionDelay: `${(i + 1) * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-violet-400 font-bold text-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      {value.title}
                    </h3>
                    <p className="text-white/35 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
