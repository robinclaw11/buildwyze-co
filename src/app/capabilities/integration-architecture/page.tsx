import CapabilityPage from "@/components/CapabilityPage";

const features = [
  {
    title: "API-First Design",
    description: "We connect your tools through clean, well-structured API integrations. RESTful, GraphQL, webhooks — whatever the ecosystem demands.",
  },
  {
    title: "Data Pipeline Engineering",
    description: "Unified data flows from disparate sources into a single source of truth. ETL, streaming, and real-time sync architectures tailored to your stack.",
  },
  {
    title: "Ecosystem Unification",
    description: "CRMs, ERPs, marketing platforms, databases — we stitch them into a cohesive ecosystem where data flows freely and accurately.",
  },
  {
    title: "Legacy System Bridging",
    description: "Modern integration layers that connect legacy systems to new tools without painful migrations. Meet your infrastructure where it is.",
  },
];

export default function IntegrationArchitecturePage() {
  return (
    <CapabilityPage
      label="Integration Architecture"
      title="Connecting Your"
      highlight="Entire Ecosystem"
      description="Tools, APIs, and data pipelines unified into a seamless operational fabric. No more silos, no more copy-pasting between systems."
      features={features}
      gradient="from-cyan-500/20 to-blue-500/20"
    />
  );
}
