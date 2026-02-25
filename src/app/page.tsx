import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import BeforeAfter from "@/components/BeforeAfter";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustedBy />
      <BeforeAfter />
      <Stats />
      <Testimonials />
      <CTA />
    </main>
  );
}
