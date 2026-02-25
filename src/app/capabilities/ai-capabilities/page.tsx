import CapabilityPage from "@/components/CapabilityPage";

const features = [
  {
    title: "Machine Learning Models",
    description: "Custom ML models trained on your data for classification, recommendation, anomaly detection, and decision automation. Production-ready, not just prototypes.",
  },
  {
    title: "Natural Language Processing",
    description: "Text analysis, document understanding, chatbot intelligence, and language-based automation. From email triage to contract analysis.",
  },
  {
    title: "Computer Vision",
    description: "Image and video analysis for quality inspection, document processing, and visual data extraction. Eyes for your automation systems.",
  },
  {
    title: "Predictive Analytics",
    description: "Forecasting models that anticipate demand, detect churn, predict failures, and surface opportunities before they become obvious.",
  },
];

export default function AICapabilitiesPage() {
  return (
    <CapabilityPage
      label="AI Capabilities"
      title="Intelligence That"
      highlight="Drives Decisions"
      description="ML models, NLP, computer vision, and predictive analytics — practical AI that solves real business problems, not science projects."
      features={features}
      gradient="from-amber-500/20 to-orange-500/20"
    />
  );
}
