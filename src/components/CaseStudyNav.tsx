import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import "./CaseStudyNav.css";

type Entry = { id: string } & ({ label: string } | { navLabel: string });
type NavProps = { sections: readonly Entry[]; ariaLabel?: string };
const label = (item: Entry) => "navLabel" in item ? item.navLabel : item.label;

export function goToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
  target.focus({ preventScroll: true });
  const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || 80;
  window.scrollTo({
    top: target.getBoundingClientRect().top + window.scrollY - offset,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
}

export function CaseStudyNav({ sections, ariaLabel = "Case study sections" }: NavProps) {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const nodes = sections.map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!nodes.length) return;

    function track() {
      if (nodes[0].getBoundingClientRect().top > 81) {
        setCurrent("");
        return;
      }
      const line = Math.max(90, window.innerHeight * .3);
      let index = nodes.length - 1;
      // A short final section may never cross the reading line.
      if (window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 2) {
        while (index > 0 && nodes[index].getBoundingClientRect().top > line) index--;
      }
      setCurrent(nodes[index].id);
    }
    track();
    const observer = new ResizeObserver(track);
    nodes.forEach(node => observer.observe(node));
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, [sections]);

  return (
    <nav className="case-nav" aria-label={ariaLabel} inert={!current}
      style={{ "--count": sections.length } as CSSProperties}>
      {sections.map(item => (
        <button key={item.id} type="button" aria-controls={item.id}
          aria-current={current === item.id ? "location" : undefined}
          onClick={() => goToSection(item.id)}>
          <span>{label(item)}</span>
        </button>
      ))}
    </nav>
  );
}

export function CaseStudyHeading({ sections, current, children, ariaLabel = "Jump to section", className = "mb-[32px] md:mb-[48px]" }:
  NavProps & { current: string; children: ReactNode; className?: string }) {
  return (
    <div className={"flex items-center justify-between gap-3 " + className}>
      <h2 className="type-section-nav" id={current + "-title"}>{children}</h2>
      <div className="case-picker relative flex size-11 shrink-0 -my-2.5 items-center justify-end md:hidden">
        <ChevronDown size={17} aria-hidden />
        <select className="absolute inset-0 size-full cursor-pointer opacity-0" aria-label={ariaLabel}
          value={current} onChange={e => goToSection(e.currentTarget.value)}>
          {sections.map(item => <option key={item.id} value={item.id}>{label(item)}</option>)}
        </select>
      </div>
    </div>
  );
}
