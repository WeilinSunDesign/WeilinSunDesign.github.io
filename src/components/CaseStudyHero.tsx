import { useEffect, useRef, useState, type ReactNode } from "react";
import { responsiveBackground } from "./ResponsiveImage";
import { useLanguage } from "../LanguageContext";

interface CaseStudyHeroProps {
  title: string;
  tags: string[];
  background: string;
  backgroundLayer?: ReactNode;
  compactIntro?: boolean;
}

export default function CaseStudyHero({ title, tags, background, backgroundLayer, compactIntro = false }: CaseStudyHeroProps) {
  const { language, labels } = useLanguage();
  const [scrollY, setScrollY] = useState(0);
  const [titleOnly, setTitleOnly] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const titleBlockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
      if (compactIntro && heroRef.current && titleBlockRef.current) {
        const heroBottom = heroRef.current.getBoundingClientRect().bottom;
        const titleBottom = titleBlockRef.current.getBoundingClientRect().bottom;
        setTitleOnly(heroBottom <= titleBottom + 1);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (compactIntro) window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [compactIntro]);

  const scrollToIntro = () => {
    const headerHeight = window.innerWidth >= 768 ? 64 : 48;
    const titleBlock = titleBlockRef.current;
    let titleHeight = titleBlock?.offsetHeight ?? 0;
    let heroEnd = window.innerHeight;
    if (compactIntro && heroRef.current && titleBlock) {
      titleHeight = titleBlock.getBoundingClientRect().height;
      heroEnd = heroRef.current.getBoundingClientRect().bottom + window.scrollY;
    }
    const behavior = compactIntro && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    window.scrollTo({ top: Math.max(0, heroEnd - titleHeight - headerHeight), behavior });
  };

  const parallax = scrollY * (typeof window !== "undefined" && window.innerWidth < 768 ? 0.1 : 0.22);

  return (
    <section ref={heroRef} className={compactIntro ? "responsive-background overflow-clip" : "responsive-background"}
      style={{
        position:           "relative",
        height:             "100svh",
        ...responsiveBackground(background),
        backgroundSize:     "var(--case-hero-size, cover)",
        backgroundPosition: `var(--case-hero-x, center) calc(var(--case-hero-y, 0%) + ${parallax}px)`,
        backgroundRepeat:   "no-repeat",
      }}
    >

      {backgroundLayer}
      {/* Sticky title block — stays put while image parallaxes under it */}
      <div
        ref={titleBlockRef}
        className={`sticky top-[48px] md:top-[64px] px-[24px] md:px-[48px] xl:px-[80px] pt-[20px] md:pt-[28px] pb-[16px] md:pb-[22px]${titleOnly ? " bg-my-bg/20 backdrop-blur-[14px]" : ""}`}
      >
        {/* H1 — bg-my-bg fills behind the text for readability */}
        <h1
          className="font-inria-serif leading-[0.95] tracking-tighter text-black bg-my-bg"
          style={{
            fontSize: "clamp(1.5rem, 3.8vw, 4.2rem)",
            paddingLeft:  "4px",
            paddingRight: "4px",
            display: "inline",
            marginBottom: "0",
          }}
        >
          {title}
        </h1>

        {/* Chips — filled with bg-my-bg */}
        <div className={titleOnly ? "hidden" : `flex flex-wrap gap-2${compactIntro
          ? " absolute top-full inset-x-[24px] mt-[4px] md:inset-x-[48px] md:mt-[10px] xl:inset-x-[80px]"
          : " mt-[20px] md:mt-[32px]"}`}>
          {tags.map((t) => (
            <span
              key={t}
              className="inline-flex rounded-full border border-black px-3 py-1 type-chip text-black bg-my-bg"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Down arrow — visible only at scroll=0, hides the moment user scrolls */}
      <button
        onClick={scrollToIntro}
        lang={language}
        aria-label={labels.scrollDown}
        tabIndex={scrollY > 0 ? -1 : 0}
        className="absolute left-1/2 -translate-x-1/2 bottom-[28px] flex items-center justify-center rounded-full bg-my-bg border border-black/25 group hover:border-brand transition-colors duration-200"
        style={{
          width: "44px", height: "44px", cursor: "pointer",
          opacity: scrollY > 0 ? 0 : 1,
          pointerEvents: scrollY > 0 ? "none" : "auto",
          transition: "opacity 0.3s ease",
        }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-black/60 group-hover:text-brand transition-colors duration-200"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </button>
    </section>
  );
}
