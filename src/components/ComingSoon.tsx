"use client";

import { useInView } from "@/hooks/useInView";

export default function ComingSoon({ title, subtitle }: { title: string; subtitle: string }) {
  const { ref, isVisible } = useInView();

  return (
    <main className="pt-20">
      <section className="relative py-28 min-h-[70vh] flex items-center" ref={ref}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-500/[0.04] rounded-full blur-[120px] pointer-events-none" />
        <div className={`max-w-4xl mx-auto px-6 text-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-8">
            <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            <span className="text-xs font-medium text-violet-300">Coming Soon</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">
            <span className="gradient-text">{title}</span>
          </h1>
          <p className="text-white/40 text-lg max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
        </div>
      </section>
    </main>
  );
}
