import { useEffect } from "react";
import ResponsiveImage from "./components/ResponsiveImage";
import { useLocation } from "react-router-dom";
import Header from "./components/Header";
import { useLanguage } from "./LanguageContext";

const resumes = [
  { label: "chineseCv", file: "/Weilin_Sun_Product_Designer_ZH.pdf", previews: ["/resume-previews/zh-1.webp"] },
  { label: "englishCv", file: "/Weilin_Sun_Product_Designer.pdf", previews: ["/resume-previews/en-1.webp"] },
] as const;

export default function AboutMe() {
  const { hash } = useLocation();
  const { labels, portfolio: { about, personal } } = useLanguage();

  useEffect(() => {
    if (hash === "#cv") {
      document.getElementById("cv")?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <div className="min-h-screen w-full bg-my-bg text-black flex flex-col font-serif">
      <Header right="none" />

      <div className="w-full flex flex-col md:flex-row border-b border-black">
        <div className="w-full md:w-1/2 border-b md:border-b-0 md:border-r border-black">
          <ResponsiveImage loading="eager"
            src={about.photo}
            alt={personal.name}
            className="w-full h-full object-cover max-h-[70vh] aspect-ratio-[4/3]"
          />
        </div>
        <div className="w-full md:w-1/2 flex flex-col justify-end pt-[40px] md:pt-[64px] pl-[24px] md:pl-[48px] pr-[24px] md:pr-[48px] pb-[40px] md:pb-[64px]">
          <h1 className="text-[clamp(2.5rem,5vw,6rem)] tracking-tighter leading-[0.9] mb-[40px] md:mb-[64px]">
            {labels.about}
          </h1>
          <div className="type-body max-w-[480px]">
            <p>{about.bio}</p>
          </div>
        </div>
      </div>

      <div className="w-full border-b border-black pt-[40px] md:pt-[64px] pl-[24px] md:pl-[48px] pr-[24px] md:pr-[48px] pb-[40px] md:pb-[64px]">
        <h2 className="type-eyebrow mb-[24px]">{labels.skills}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[40px]">
          {about.skills.map((group) => (
            <div key={group.category}>
              <p className="type-subhead text-[18px] mb-[16px]">{group.category}</p>
              <div className="flex flex-wrap gap-[8px]">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="type-chip border border-black px-[12px] py-[6px] opacity-70"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <section id="cv" className="w-full scroll-mt-[48px] px-[24px] py-[40px] md:scroll-mt-[64px] md:px-[48px] md:py-[64px]" aria-labelledby="cv-title">
        <h2 id="cv-title" className="font-sans text-sm tracking-widest uppercase opacity-40 mb-[24px]">{labels.cv}</h2>
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
          {resumes.map(({ label, file, previews }) => (
            <article key={label} className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-3 border border-black px-4 py-3">
                <h3 className="type-subhead">{labels[label]}</h3>
                <a
                  href={file}
                  download
                  aria-label={`${labels.downloadCv} · ${labels[label]}`}
                  className="inline-flex items-center gap-2 rounded-full border border-black px-4 py-2 type-chip hover:bg-black hover:text-white transition-colors"
                >
                  {labels.downloadCv}
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 5v14M5 12l7 7 7-7" />
                  </svg>
                </a>
              </div>
              <a href={file} target="_blank" rel="noopener noreferrer" className="block border-x border-b border-black bg-white">
                {previews.map((preview, index) => (
                  <ResponsiveImage
                    key={preview}
                    src={preview}
                    alt={previews.length === 1 ? labels[label] : `${labels[label]} · ${index + 1}`}
                    sizes="(min-width: 768px) calc(50vw - 64px), calc(100vw - 48px)"
                    className="block w-full"
                  />
                ))}
              </a>
            </article>
          ))}
        </div>
      </section>

    </div>
  );
}
