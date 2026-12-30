import PdfProject from "./components/PdfProject";

const pages = [
  "The Family",
  "Background and questionnaire",
  "Research into family relationships",
  "Inspiration, sketches and model testing",
  "Chair and desk configurations",
  "Mortise and tenon details",
  "Final design",
];

export default function FamilyPage() {
  return (
    <PdfProject
      slug="family"
      pdfName="the-family"
      hero="together"
      intro="cover"
      introAlt="Two curved chairs beside a set of nesting tables"
      title="The Family — Modular Parent–Child Furniture"
      tags={["Furniture Design", "Mortise and Tenon", "Model Making"]}
      pages={pages}
      details={[
        { label: "Overview:", value: "I interviewed families in China about when and where parents and children talk at home. Those conversations led me to design a set of chairs and tables for the time they spend together." },
        { label: "The core concept:", value: "Two chairs of different heights share a continuous curve. Smaller tables slide out from beneath a square top so a parent and child can sit side by side or work separately." },
        { label: "Year:", value: "2021" },
        { label: "My Role:", value: "Furniture Designer · Personal Project" },
      ]}
    />
  );
}
