import { useRef } from "react";
import Header from "./Header";
import CaseStudyHero from "./CaseStudyHero";
import { CaseStudyIntro } from "./CaseStudyLayout";

interface PdfProjectProps {
  slug: string;
  pdfName?: string;
  hero?: string;
  intro?: string;
  introAlt: string;
  title: string;
  tags: string[];
  details: { label: string; value: string }[];
  pages: string[];
}

export default function PdfProject({
  slug, pdfName = slug, hero = "cover", intro = "intro", introAlt, title, tags, details, pages,
}: PdfProjectProps) {
  const introRef = useRef<HTMLElement>(null);
  const pdf = `/${slug}/${pdfName}.pdf`;
  return (
    <div className="min-h-screen w-full bg-my-bg text-black font-serif">
      <div className="fixed top-0 left-0 right-0 z-50">
        <Header right="projects" />
      </div>
      <CaseStudyHero title={title} tags={tags} background={`/${slug}/${hero}.webp`} compactIntro />
      <CaseStudyIntro
        sectionRef={introRef}
        image={{ src: `/${slug}/${intro}.webp`, alt: introAlt }}
        details={[
          ...details,
          { label: "Project PDF:", value: <a className="text-brand underline" href={pdf} target="_blank" rel="noopener noreferrer">Open project PDF</a> },
        ]}
        fillScreen
      />
      <article aria-label={`${title} — original portfolio pages`}>
        {pages.map((label, index) => (
          <a key={label} className="block" href={`${pdf}#page=${index + 1}`} target="_blank" rel="noopener noreferrer">
            <img className="block w-full h-auto" width={3300} height={1167}
              src={`/${slug}/page-${index + 1}.png`} alt={`Page ${index + 1} — ${label}`}
              loading="lazy" decoding="async" />
          </a>
        ))}
      </article>
    </div>
  );
}
