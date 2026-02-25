"use client";

import { useInView } from "@/hooks/useInView";

export default function CTA() {
  const { ref, isVisible } = useInView();

  return (
    <section id="contact" className="relative py-28" ref={ref}>
      <div className="section-divider mb-28" />

      <div className="max-w-5xl mx-auto px-6">
        <div
          className={`relative rounded-3xl overflow-hidden transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-dark-800 to-cyan-600/10" />
          <div className="absolute inset-0 dot-grid opacity-50" />

          {/* Glow orbs */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-violet-500/20 rounded-full blur-[100px]" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-cyan-500/15 rounded-full blur-[100px]" />

          {/* Content */}
          <div className="relative px-8 py-20 sm:px-16 sm:py-24 text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-violet-300/60 mb-6">
              Ready to Transform?
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Let&apos;s Build Something{" "}
              <span className="gradient-text">Intelligent</span>
            </h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Not every business needs AI. We first determine if you should use
              it at all — and build the right system if you should. No hype,
              just results.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="mailto:hello@buildwyze.co" className="btn-primary text-base">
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
              <a href="mailto:hello@buildwyze.co" className="btn-secondary text-base">
                Send Us a Message
              </a>
            </div>

            {/* Trust note */}
            <p className="mt-8 text-white/20 text-xs">
              Free consultation. No commitment. We&apos;ll tell you honestly if AI is right for you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
