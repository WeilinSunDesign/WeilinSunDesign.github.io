import { useRef } from "react";
import Header from "./components/Header";
import CaseStudyHero from "./components/CaseStudyHero";
import { CaseStudyIntro } from "./components/CaseStudyLayout";

const pdf = "/family/the-family.pdf";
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
  const introRef = useRef<HTMLElement>(null);
  return (
    <div className="min-h-screen w-full bg-my-bg text-black font-serif">
      <div className="fixed top-0 left-0 right-0 z-50">
        <Header right="projects" />
      </div>
      <CaseStudyHero
        title="The Family — Modular Parent–Child Furniture"
        tags={["Furniture Design", "Mortise and Tenon", "Model Making"]}
        background="/family/together.webp"
        compactIntro
      />
      <CaseStudyIntro
        sectionRef={introRef}
        image={{ src: "/family/cover.webp", alt: "Two curved chairs beside a set of nesting tables" }}
        details={[
          { label: "Overview:", value: "I interviewed families in China about when and where parents and children talk at home. Those conversations led me to design a set of chairs and tables for the time they spend together." },
          { label: "The core concept:", value: "Two chairs of different heights share a continuous curve. Smaller tables slide out from beneath a square top so a parent and child can sit side by side or work separately." },
          { label: "Year:", value: "2021" },
          { label: "My Role:", value: "Furniture Designer · Personal Project" },
          { label: "Project PDF:", value: <a className="text-brand underline" href={pdf} target="_blank" rel="noopener noreferrer">Open original PDF</a> },
        ]}
        fillScreen
      />
      <article aria-label="The Family — original portfolio pages">
        {pages.map((title, index) => (
          <a key={title} className="block" href={`${pdf}#page=${index + 1}`} target="_blank" rel="noopener noreferrer">
            <img className="block w-full h-auto" width={3300} height={1167}
              src={`/family/page-${index + 1}.png`} alt={`Page ${index + 1} — ${title}`}
              loading="lazy" decoding="async" />
          </a>
        ))}
      </article>
    </div>
  );
}
