import PdfProject from "./components/PdfProject";
import { projects } from "./portfolio.config";

export function IrrigationPage() {
  const project = projects.find(p => p.slug === "irrigation")!;
  return (
    <PdfProject
      slug={project.slug}
      title={project.title}
      tags={project.chips}
      introAlt="A solar-powered treatment unit in a field near an oil pump"
      details={[
        { label: "Overview:", value: "In my hometown, oil extraction has affected the water farmers use to irrigate their fields. I interviewed local residents to understand how they share water and when their crops need it." },
        { label: "The core concept:", value: "The design gives neighbouring farms a shared network of solar-powered units. Each unit uses microorganisms to break down oil pollutants. A five-day schedule coordinates treatment and irrigation across nine plots." },
        { label: "Portfolio year:", value: project.year },
        { label: "My Role:", value: "Systems Designer · Personal Project" },
      ]}
      pages={[
        "Irrigation",
        "Oil pollution and interviews with residents",
        "Water treatment methods and bioremediation",
        "Irrigation practices, climate and system concept",
        "Treatment unit and water distribution schedule",
        "Final design and irrigation controls",
      ]}
    />
  );
}

export function BloomBellPage() {
  const project = projects.find(p => p.slug === "bloom-bell")!;
  return (
    <PdfProject
      slug={project.slug}
      title={project.title}
      tags={project.chips}
      introAlt="Exploded view of the orange model boat, including its motors, battery and pH probe"
      details={[
        { label: "Overview:", value: "Algal blooms can make water pollution visible. I wanted to give students and local residents a way to investigate the water around them, starting with a model boat they could build and steer." },
        { label: "The core concept:", value: "I built a remote-controlled boat with a pH probe and tested it on water. The proposed app lets teams steer their boats, compare readings and discuss what they find during community competitions." },
        { label: "Portfolio year:", value: project.year },
        { label: "My Role:", value: "Industrial & Interaction Designer · Personal Project" },
      ]}
      pages={[
        "Bloom Bell",
        "Algal blooms and affected waterways in China",
        "Algae treatment and environmental participation",
        "School and community activities, boat competition and app concept",
        "Stakeholder map and competition workflow",
        "Service blueprint, hardware and sketches",
        "App architecture and interface design",
        "Arduino prototype and water testing",
        "Exploded view and final boat design",
      ]}
    />
  );
}
