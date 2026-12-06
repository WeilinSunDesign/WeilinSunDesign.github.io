import type { ReactNode, Ref } from "react";
import ResponsiveImage from "./ResponsiveImage";

interface CaseStudyIntroProps {
  sectionRef: Ref<HTMLElement>;
  image: { src: string; alt: string };
  details: { label: string; value: ReactNode }[];
  fillScreen?: boolean;
}

export function CaseStudyIntro({ sectionRef, image, details, fillScreen = false }: CaseStudyIntroProps) {
  return (
    <section ref={sectionRef} className={fillScreen
      ? "flex min-h-[calc(100svh-48px)] flex-col pt-[32px] pb-[36px] md:min-h-[calc(100svh-64px)] md:pt-[44px] md:pb-[48px]"
      : "flex flex-col pb-[56px] md:pb-[80px]"}
    >
      <div className={`flex flex-col md:grid md:grid-cols-2 px-[24px]${fillScreen
        ? " gap-[16px] md:gap-[32px] md:px-[48px] xl:px-[96px]"
        : " md:px-[96px]"}`}>
        <div className="flex flex-col justify-center self-stretch">
          <ResponsiveImage
            src={image.src}
            alt={image.alt}
            className={fillScreen ? "block w-full md:max-h-[calc(100svh-190px)] md:object-contain md:object-left" : "block w-full"}
            sizes={fillScreen
              ? "(min-width: 1280px) calc(50vw - 112px), (min-width: 768px) calc(50vw - 64px), calc(100vw - 48px)"
              : "(min-width: 768px) calc(50vw - 96px), calc(100vw - 48px)"}
          />
        </div>
        <dl className={`flex flex-col justify-center${fillScreen ? "" : " py-[28px] md:pt-[112px] md:pb-[72px] md:pl-[48px]"}`}>
          {details.map(({ label, value }) => (
            <div key={label} className={`grid grid-cols-[100px_1fr] gap-x-[10px] md:gap-x-[14px] border-b border-black/12 last:border-b-0 items-start${fillScreen
              ? " py-[10px] md:py-[12px] xl:grid-cols-[130px_1fr]"
              : " py-[12px] md:py-[20px] md:grid-cols-[130px_1fr]"}`}>
              <dt className="type-eyebrow md:text-[14px] leading-relaxed pt-[2px]">{label}</dt>
              <dd className="font-futura-medium text-[13px] md:text-[15px] leading-relaxed text-black">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function CaseStudyBody({ children, wide }: { children: ReactNode; wide: boolean }) {
  return (
    <div className={wide
      ? "w-full px-[24px] md:px-[192px] pb-[80px]"
      : "flex-1 w-full max-w-[860px] mx-auto px-[24px] md:px-[48px] xl:px-0 pb-[96px]"
    }>
      {children}
    </div>
  );
}
