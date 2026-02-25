import CapabilityPage from "@/components/CapabilityPage";

const features = [
  {
    title: "Reliability by Design",
    description: "Every automation we build includes fault tolerance, retry logic, and graceful degradation. Systems that self-heal when things go wrong — because they will.",
  },
  {
    title: "Scalable Orchestration",
    description: "From handling 10 tasks to 10,000 — our architectures scale horizontally without rearchitecting. Event-driven designs that grow with your business.",
  },
  {
    title: "Maintainable Systems",
    description: "Modular, well-documented automation blueprints that your team can understand, extend, and modify. No black boxes, no vendor lock-in.",
  },
  {
    title: "Monitoring & Observability",
    description: "Built-in dashboards, alerting, and logging so you always know what your automations are doing — and catch issues before they become problems.",
  },
];

export default function AutomationArchitecturePage() {
  return (
    <CapabilityPage
      label="Automation Architecture"
      title="Designing Automation That"
      highlight="Actually Works"
      description="We architect automation systems built for the real world — reliable, scalable, and maintainable. Not fragile scripts, but production-grade infrastructure."
      features={features}
    />
  );
}
