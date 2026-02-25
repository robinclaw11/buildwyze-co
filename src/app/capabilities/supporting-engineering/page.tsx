import CapabilityPage from "@/components/CapabilityPage";

const features = [
  {
    title: "DevOps & CI/CD",
    description: "Automated deployment pipelines, infrastructure as code, and containerized environments that keep your automation systems shipping fast and safe.",
  },
  {
    title: "Monitoring & Alerting",
    description: "Comprehensive observability stacks — metrics, logs, traces, and intelligent alerting that tells you what matters, not just what happened.",
  },
  {
    title: "Testing & Quality Assurance",
    description: "Automated testing frameworks for your automation. Unit tests, integration tests, and end-to-end validation to catch issues before production.",
  },
  {
    title: "Infrastructure Management",
    description: "Cloud infrastructure provisioning, scaling, and cost optimization. We keep the lights on so your automations never miss a beat.",
  },
];

export default function SupportingEngineeringPage() {
  return (
    <CapabilityPage
      label="Supporting Engineering"
      title="The Engineering That Keeps"
      highlight="Everything Running"
      description="DevOps, monitoring, testing, and infrastructure — the critical foundation that ensures your automation systems are always reliable, always performing."
      features={features}
      gradient="from-purple-500/20 to-pink-500/20"
    />
  );
}
