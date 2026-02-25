# Buildwyze.co

## Overview
Agency website for **Buildwyze** — an AI-powered automation services company. Inspired by [octacer.com](https://octacer.com) structure but with a distinct violet/cyan dark aesthetic theme.

## Tech Stack
- **Framework**: Next.js 14 (App Router, static export)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4
- **Animations**: CSS transitions + custom `useInView` hook (IntersectionObserver)
- **No extra dependencies** — zero runtime deps beyond Next.js/React/Tailwind

## Design System
- **Background**: Deep dark (#030014) with dot-grid pattern
- **Accent Primary**: Violet (#8B5CF6) / Purple (#A855F7)
- **Accent Secondary**: Cyan (#06B6D4)
- **Gradients**: Violet → Cyan for text and key elements
- **Cards**: Glass morphism (frosted bg, subtle borders, hover glow)
- **Typography**: Inter font, generous whitespace
- **Animations**: Scroll-triggered fade-in-up on all sections, floating orbs in hero, animated stat counters, scrolling logo marquee

## Project Structure
```
src/
├── app/
│   ├── layout.tsx        # Root layout, metadata, font import
│   ├── page.tsx          # Assembles all section components
│   └── globals.css       # Full design system (glow effects, glass cards, buttons, gradients, noise overlay, dot grid, scrollbar)
├── components/
│   ├── Navbar.tsx        # Sticky nav, scroll-aware bg, mobile hamburger menu
│   ├── Hero.tsx          # Animated hero with floating gradient orbs, badge, headline, CTAs
│   ├── TrustedBy.tsx     # Auto-scrolling logo marquee with fade edges
│   ├── BeforeAfter.tsx   # Before/After comparison (red vs violet cards)
│   ├── Services.tsx      # 4 service pillar cards (AI Decisions, Automation, Integration, Consulting)
│   ├── Process.tsx       # 4-step alternating timeline (Discovery → Architecture → Engineering → Launch)
│   ├── Industries.tsx    # 6 industry cards (Healthcare, Real Estate, E-Commerce, Logistics, Education, Finance)
│   ├── Stats.tsx         # Animated number counters (150+ automations, 99.9% uptime, 40% cost reduction, 3x speed)
│   ├── Testimonials.tsx  # 3 client testimonial cards
│   ├── About.tsx         # Company description + 3 value cards
│   ├── CTA.tsx           # Final CTA section with gradient background
│   └── Footer.tsx        # Full footer with nav links, social links, copyright
└── hooks/
    └── useInView.ts      # IntersectionObserver hook for scroll animations
```

## Commands
- `npm run dev` — Dev server (default port 3000)
- `npm run build` — Static export build
- `npm run lint` — ESLint

## Key Patterns
- All interactive components use `"use client"` directive
- Scroll animations use the shared `useInView` hook — returns `{ ref, isVisible }`
- CSS classes for reuse: `glass-card`, `gradient-text`, `gradient-text-warm`, `btn-primary`, `btn-secondary`, `glow-violet`, `glow-border`, `section-divider`, `dot-grid`
- Config: `next.config.mjs` (not .ts — Next 14 doesn't support .ts config)
- Tailwind extended with custom colors (`dark-*`, `accent-*`), animations, and keyframes in `tailwind.config.ts`

## Content
- Company name: **Buildwyze**
- Tagline: "We Engineer Systems That Think, Decide & Execute"
- Email placeholder: hello@buildwyze.co
- All testimonials and client logos are placeholder/fictional
