"use client";

import { useInView } from "@/hooks/useInView";

const testimonials = [
  {
    quote:
      "Buildwyze didn't just automate our processes — they rethought them entirely. Our onboarding went from 3 days to 15 minutes.",
    name: "Sarah Chen",
    role: "COO",
    company: "NovaTech Solutions",
    initials: "SC",
  },
  {
    quote:
      "The AI decision system they built handles 80% of our support tickets automatically. Our team now focuses on what actually matters.",
    name: "Marcus Rivera",
    role: "Head of Operations",
    company: "PulseAI",
    initials: "MR",
  },
  {
    quote:
      "We went from 12 disconnected tools to one unified system. The ROI was visible within the first month. Absolutely game-changing.",
    name: "Amira Patel",
    role: "Founder & CEO",
    company: "ArcVentures",
    initials: "AP",
  },
];

export default function Testimonials() {
  const { ref, isVisible } = useInView();

  return (
    <section className="relative py-28" ref={ref}>
      <div className="section-divider mb-28" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-20 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-sm uppercase tracking-[0.2em] text-violet-400 mb-4">
            Testimonials
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            What Our{" "}
            <span className="gradient-text">Clients Say</span>
          </h2>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`glass-card rounded-2xl p-8 flex flex-col transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${(i + 1) * 150}ms` }}
            >
              {/* Quote icon */}
              <svg
                className="w-10 h-10 text-violet-500/20 mb-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>

              {/* Quote */}
              <p className="text-white/60 leading-relaxed mb-8 flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-white/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-violet-300">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-white/35 text-xs">
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
