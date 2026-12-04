import { useEffect, useRef, useState } from "react";
import { responsiveBackground } from "./ResponsiveImage";
import { useLanguage } from "../LanguageContext";

interface CaseStudyHeroProps {
  title: string;
  tags: string[];
  background: string;
}

export default function CaseStudyHero({ title, tags, background }: CaseStudyHeroProps) {
  const { language, labels } = useLanguage();
  const [scrollY, setScrollY] = useState(0);
  const titleBlockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="responsive-background"
      style={{
        position:           "relative",
        height:             "100svh",
        ...responsiveBackground(background),
        backgroundSize:     "cover",
        backgroundPosition: typeof window !== "undefined" && window.innerWidth < 768
          ? `center ${scrollY * 0.1}px`
          : `center ${scrollY * 0.22}px`,
        backgroundRepeat:   "no-repeat",
      }}
    >

      {/* Sticky title block — stays put while image parallaxes under it */}
      <div ref={titleBlockRef} className="sticky top-[48px] md:top-[64px] px-[24px] md:px-[48px] xl:px-[80px] pt-[20px] md:pt-[28px] pb-[16px] md:pb-[22px]">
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
        <div className="flex flex-wrap gap-2 mt-[20px] md:mt-[32px]">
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
        onClick={() => {
          const headerH = window.innerWidth >= 768 ? 64 : 48;
          window.scrollTo({ top: Math.max(0, window.innerHeight - (titleBlockRef.current?.offsetHeight ?? 0) - headerH), behavior: "smooth" });
        }}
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
