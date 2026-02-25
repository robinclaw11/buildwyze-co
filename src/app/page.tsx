import Hero from "@/components/Hero";
import BeforeAfter from "@/components/BeforeAfter";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <BeforeAfter />
      <Stats />
      <Testimonials />
      <CTA />
    </main>
  );
}
