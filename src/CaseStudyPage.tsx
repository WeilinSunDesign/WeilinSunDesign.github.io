import ResponsiveImage, { responsiveBackground } from "./components/ResponsiveImage";
import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Header from "./components/Header";
import CaseStudyHero from "./components/CaseStudyHero";
import { CaseStudyBody, CaseStudyIntro } from "./components/CaseStudyLayout";
import { registry } from "./case-studies/registry";
import type { Block, Section } from "./case-studies/types";
import { useLanguage } from "./LanguageContext";

// ── Image block ───────────────────────────────────────────────────────────────

function CaseImage({ src, caption, ratio = "auto" }: { src: string; caption?: string; ratio?: string }) {
  const [error, setError] = useState(false);
  return (
    <div className="flex flex-col gap-[6px]">
      {error ? (
        <div
          className="w-full bg-black/[0.03] border border-dashed border-black/12 flex items-center justify-center"
          style={{ aspectRatio: ratio === "auto" ? undefined : ratio, minHeight: "120px" }}
        >
          <p className="type-eyebrow text-black/25">{src}</p>
        </div>
      ) : (
        <ResponsiveImage
          src={`/${src}`}
          alt={caption || src}
          className="w-full object-cover"
          style={ratio === "auto" ? undefined : { aspectRatio: ratio }}
          loading="lazy"
          decoding="async"
          onError={() => setError(true)}
        />
      )}
      {caption && (
        <p className="font-futura-heavy text-[11px] opacity-30 text-black">{caption}</p>
      )}
    </div>
  );
}

// ── Block renderer ────────────────────────────────────────────────────────────

function RenderBlock({ block, largerBodyText }: { block: Block; largerBodyText?: boolean }) {
  switch (block.type) {
    case "paragraph":
      return <p className={`type-body mb-[20px]${largerBodyText ? " text-[17px]" : ""}`}>{block.text}</p>;

    case "paragraph-key":
      return <p className={`type-body-key mb-[20px]${largerBodyText ? " text-[19px]" : ""}`}>{block.text}</p>;

    case "decision":
      return (
        <p className={`type-decision mb-[20px]${largerBodyText ? " text-[17px]" : ""}`}>{block.text}</p>
      );

    case "subhead":
      return (
        <p className="font-futura-heavy text-[14px] uppercase tracking-[0.06em] text-black mb-[12px] mt-[32px]">
          {block.text}
        </p>
      );

    case "image":
      return (
        <div className="mb-[32px]">
          <CaseImage src={block.src!} caption={block.caption} ratio={block.ratio} />
        </div>
      );

    case "image-row":
      return (
        <div
          className="mb-[32px] grid gap-[12px]"
          style={{ gridTemplateColumns: `repeat(${block.images?.length ?? 2}, 1fr)` }}
        >
          {block.images?.map((img, i) => (
            <CaseImage key={i} src={img.src} caption={img.caption} />
          ))}
        </div>
      );

    case "experience-flow":
      return (
        <ol role="list" aria-label={block.label} className="mb-[28px] grid gap-[8px] border-y border-brand/40 bg-brand/10 px-[16px] py-[14px] lg:grid-cols-3 lg:gap-[16px]">
          {block.steps.map((step, index) => (
            <li key={step} className="flex flex-col items-start gap-[8px] lg:flex-row lg:items-center lg:justify-between">
              <span className="type-subhead font-bold">{step}</span>
              {index < block.steps.length - 1 && (
                <ArrowRight aria-hidden="true" size={16} className="shrink-0 rotate-90 text-grey-2 lg:rotate-0" />
              )}
            </li>
          ))}
        </ol>
      );

    case "feature-grid":
      return (
        <dl className="mb-[32px] grid grid-cols-1 gap-[16px] md:grid-cols-3">
          {block.features.map(({ title, description }) => (
            <div key={title} className="border-t border-black/15 pt-[14px]">
              <dt className="type-subhead mb-[8px] font-bold">{title}</dt>
              <dd className="type-body-sm">{description}</dd>
            </div>
          ))}
        </dl>
      );

    case "table": {
      const table = (
        <table className="w-full border-collapse text-left">
          <caption className={block.collapsible ? "sr-only" : "type-subhead mb-3 text-left"}>{block.caption}</caption>
          <thead>
            <tr className="border-y border-black/20">
              {block.columns.map(column => (
                <th key={column} scope="col" className="type-chip px-2 py-3 align-top md:px-4">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map(([rowLabel, ...values]) => (
              <tr key={rowLabel} className="border-b border-black/12">
                <th scope="row" className="type-body-sm w-[36%] px-2 py-3 font-bold align-top md:px-4">{rowLabel}</th>
                {values.map((value, index) => (
                  <td key={block.columns[index + 1]} className="type-body-sm px-2 py-3 align-top md:px-4">{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );

      return block.collapsible ? (
        <details className="mb-[32px] border-y border-black/15">
          <summary className="type-subhead cursor-pointer px-2 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 md:px-4">
            {block.caption}
          </summary>
          {table}
        </details>
      ) : <div className="mb-[32px]">{table}</div>;
    }

    case "product-preview":
      return (
        <div>
          <a
            href={block.url}
            target="_blank"
            rel="noopener noreferrer"
            className="type-subhead mb-[24px] inline-flex items-center gap-2 rounded-full border border-black px-5 py-3 transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Open {block.productName}
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          <iframe
            title={`${block.productName} interactive product preview`}
            src={block.url}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin"
            className="block h-[min(75svh,640px)] min-h-[420px] w-full rounded-[8px] border border-black/15 bg-black/[0.02]"
          />
        </div>
      );

    default:
      return null;
  }
}

// ── Sidebar nav ───────────────────────────────────────────────────────────────

function SidebarNav({
  sections,
  active,
  visible,
  onNavigate,
}: {
  sections: Section[];
  active: string;
  visible: boolean;
  onNavigate: (id: string) => void;
}) {
  const activeIdx = sections.findIndex((s) => s.id === active);

  return (
    <nav
      className="hidden xl:flex flex-col items-start"
      style={{
        position:      "fixed",
        left:          "36px",
        top:           "50%",
        transform:     "translateY(-50%)",
        zIndex:        20,
        opacity:       visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transition:    "opacity 0.4s ease",
      }}
    >
      {sections.map((section, i) => {
        const isActive = i === activeIdx;
        return (
          <div key={section.id} className="flex flex-col items-start">
            <button
              onClick={() => onNavigate(section.id)}
              className="flex items-center gap-[10px] py-[2px]"
              style={{ outline: "none", background: "none", border: "none", cursor: "pointer" }}
            >
              <div
                style={{
                  width:           isActive ? "8px" : "5px",
                  height:          isActive ? "8px" : "5px",
                  borderRadius:    "50%",
                  border:          isActive ? "1px solid #63C2BD" : "1px solid rgba(19,19,19,0.28)",
                  backgroundColor: isActive ? "#63C2BD" : "transparent",
                  flexShrink:      0,
                  transition:      "width 0.35s cubic-bezier(.4,0,.2,1), height 0.35s cubic-bezier(.4,0,.2,1), background-color 0.3s ease, border-color 0.3s ease",
                }}
              />
              <span
                style={{
                  fontSize:      "11px",
                  letterSpacing: "0.02em",
                  fontFamily:    "var(--font-futura-medium)",
                  color:         isActive ? "#63C2BD" : "#131313",
                  whiteSpace:    "nowrap",
                  opacity:       isActive ? 1 : 0,
                  transform:     isActive ? "translateX(0)" : "translateX(-4px)",
                  transition:    "opacity 0.3s ease, transform 0.3s ease",
                  pointerEvents: isActive ? "auto" : "none",
                }}
              >
                {section.navLabel}
              </span>
            </button>

            {i < sections.length - 1 && (
              <div
                style={{
                  width:           "1px",
                  height:          "20px",
                  backgroundColor: "rgba(19,19,19,0.16)",
                  marginLeft:      isActive ? "3.5px" : "2px",
                  marginTop:       "2px",
                  marginBottom:    "2px",
                  transition:      "margin-left 0.35s cubic-bezier(.4,0,.2,1)",
                }}
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, labels } = useLanguage();
  const content = slug ? registry[slug] : undefined;

  const [activeSection, setActiveSection] = useState("");
  const [navVisible,    setNavVisible]    = useState(false);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const introRef = useRef<HTMLElement>(null);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  useEffect(() => {
    if (!content) return;
    window.scrollTo({ top: 0, behavior: "auto" });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    content.sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) { sectionRefs.current[s.id] = el; observer.observe(el); }
    });

    const handleScroll = () => {
      const introBottom = introRef.current?.getBoundingClientRect().bottom;
      setNavVisible(introBottom === undefined ? window.scrollY > 200 : introBottom <= 64);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [content]);

  // ── 404 / WIP state ──
  if (!content) {
    return (
      <div lang={language} className="min-h-screen w-full bg-my-bg flex flex-col font-serif">
        <Header />
        <div className="flex-1 flex items-center justify-center px-[48px]">
          <div className="text-center">
            <p className="type-eyebrow mb-[16px]">{labels.caseStudy}</p>
            <h1 className="font-futura-heavy text-[2rem] mb-[24px]">{labels.notFound}</h1>
            <Link to="/projects" className="type-body hover:text-brand transition-colors">
              ← {labels.backToProjects}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-my-bg text-black flex flex-col font-serif">
      {content.fullScreenHero ? (
        <div className="fixed top-0 left-0 right-0 z-50">
          <Header right="projects" />
        </div>
      ) : <Header />}

      <SidebarNav
        sections={content.sections}
        active={activeSection}
        visible={navVisible}
        onNavigate={scrollTo}
      />

      {content.fullScreenHero ? (
        <>
          <CaseStudyHero
            title={content.title}
            tags={content.heroTags}
            background={`/${content.fullScreenHero.background}`}
          />
          <CaseStudyIntro
            sectionRef={introRef}
            image={{ ...content.fullScreenHero.introImage, src: `/${content.fullScreenHero.introImage.src}` }}
            details={content.intro}
          />
        </>
      ) : <section
        className="responsive-background relative w-full overflow-hidden"
        style={
          content.heroBackground
            ? {
                ...responsiveBackground(`/${content.heroBackground}`),
                backgroundSize:     "cover",
                backgroundPosition: "center",
              }
            : {}
        }
      >
        <div className="bg-my-bg/80 backdrop-blur-[2px] px-[24px] pt-[48px] pb-[48px] md:px-[80px] md:pt-[64px] md:pb-[64px] xl:px-[120px]">
          <div className="flex flex-wrap gap-[8px] mb-[32px]">
            {content.heroTags.map((tag) => (
              <span
                key={tag}
                className="type-chip border border-black/30 px-[12px] py-[5px] rounded-full text-black/60"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="type-display max-w-[900px] mb-[48px] md:mb-[64px]">
            {content.title}
          </h1>

          {/* Intro metadata grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[48px] gap-y-[16px] max-w-[800px]">
            {content.intro.map(({ label, value }) => (
              <div key={label} className="flex gap-[16px]">
                <span className="font-futura-heavy text-[13px] opacity-40 shrink-0 w-[90px]">
                  {label}
                </span>
                <span className="type-body">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>}

      {/* ── Sections ───────────────────────────────────────────────────────── */}
      <CaseStudyBody wide={Boolean(content.fullScreenHero)}>
        {content.sections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            className={content.fullScreenHero && index === 0
              ? "border-t border-black/15 pt-[8px] scroll-mt-[80px]"
              : "pt-[64px] md:pt-[80px] scroll-mt-[80px]"}
          >
            {section.heading && (
              <p className="type-section-nav mb-[32px] md:mb-[48px]">
                {section.heading}
              </p>
            )}

            {section.blocks.map((block, i) => (
              <RenderBlock key={i} block={block} largerBodyText={content.largerBodyText} />
            ))}
          </section>
        ))}
      </CaseStudyBody>
    </div>
  );
}
