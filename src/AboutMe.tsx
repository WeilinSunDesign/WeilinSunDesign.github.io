import { useEffect } from "react";
import ResponsiveImage from "./components/ResponsiveImage";
import { useLocation } from "react-router-dom";
import Header from "./components/Header";
import { useLanguage } from "./LanguageContext";
import { ArrowRight } from "lucide-react";

const resumes = [
  { label: "chineseCv", file: "/Weilin_Sun_Product_Designer_ZH.pdf", previews: ["/resume-previews/zh-1.webp"] },
  { label: "englishCv", file: "/Weilin_Sun_Product_Designer.pdf", previews: ["/resume-previews/en-1.webp"] },
] as const;

function Paragraphs({ text }: { text: string[] }) {
  return (
    <div className="type-body max-w-[68ch] space-y-4">
      {text.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </div>
  );
}

const sectionStyle = "border-t border-black px-6 py-12 md:px-12 md:py-20";
const splitLayout = "grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16";
const sectionTitle = "type-section-title text-balance";
const subheading = "type-section-nav mb-6 text-balance leading-tight";

function AboutStory() {
  const { portfolio: { about } } = useLanguage();
  const { journey, ethos, principles, exploring } = about;

  return (
    <>
      <section className={sectionStyle}>
        <div className={splitLayout}>
          <div>
            <h2 className={sectionTitle}>{journey.title}</h2>
            <p className="type-body-key mt-6 max-w-[36ch]">{journey.opening}</p>
          </div>
          <ol className="divide-y divide-black/20">
            {journey.stages.map(({ title, place, paragraphs }, index) => (
              <li key={title} className="grid grid-cols-[auto_1fr] gap-4 py-9 first:pt-0 last:pb-0 md:gap-8">
                <span className="type-subhead mt-1 text-grey-2">{String(index + 1).padStart(2, "0")}.</span>
                <div>
                  <h3 className="text-balance text-2xl leading-tight md:text-3xl">{title}</h3>
                  <p className="mt-2 mb-5 text-base italic text-grey-2">{place}</p>
                  <Paragraphs text={paragraphs} />
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-12 border-t border-black/20 pt-10 text-center md:mt-16 md:pt-14">
          <ol className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-futura-heavy text-base md:gap-x-5 md:text-xl">
            {journey.path.map((label, index) => (
              <li key={label} className="flex items-center gap-3 md:gap-5">
                {index > 0 && <ArrowRight aria-hidden="true" size={18} className="text-brand" />}
                {label}
              </li>
            ))}
          </ol>
          <p className="type-body mx-auto mt-8 max-w-[68ch] text-balance">{journey.reflection}</p>
          <p className="mx-auto mt-4 max-w-[48ch] text-balance text-xl leading-snug italic md:text-2xl">{journey.question}</p>
        </div>
      </section>

      <section className={`${sectionStyle} ${splitLayout}`}>
        <h2 className={sectionTitle}>{ethos.title}</h2>
        <div>
          <h3 className={subheading}>{ethos.heading}</h3>
          <Paragraphs text={ethos.paragraphs} />
        </div>
      </section>

      <section className={sectionStyle}>
        <h2 className={sectionTitle}>{principles.title}</h2>
        <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-y-12">
          {principles.items.map(({ title, text }, index) => (
            <li key={title} className="border-t border-black/30 pt-5">
              <h3 className="mb-4 text-balance text-2xl leading-tight">
                <span className="type-subhead mb-3 block text-grey-2">{String(index + 1).padStart(2, "0")}.</span>
                {title}
              </h3>
              <p className="type-body">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${sectionStyle} ${splitLayout}`}>
        <h2 className={sectionTitle}>{exploring.title}</h2>
        <div>
          <h3 className={subheading}>{exploring.heading}</h3>
          <Paragraphs text={exploring.paragraphs} />
          <ul className="type-body-key my-6 max-w-[60ch] divide-y divide-black/15 border-y border-black/15">
            {exploring.topics.map(topic => <li key={topic} className="py-2">{topic}</li>)}
          </ul>
          <p className="type-body max-w-[68ch]">{exploring.conclusion}</p>
        </div>
      </section>
      <p className={`${sectionStyle} text-center text-balance text-2xl leading-snug md:text-4xl`}>
        <strong className="font-normal italic">{about.closing}</strong>
      </p>
    </>
  );
}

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
        <div className="relative w-full md:w-1/2 border-b md:border-b-0 md:border-r border-black">
          <ResponsiveImage loading="eager"
            src={about.photo}
            alt={personal.name}
            className="block w-full h-full object-cover max-h-[70vh] md:absolute md:inset-0 md:max-h-none"
          />
        </div>
        <div className="flex w-full flex-col justify-center px-6 py-10 md:w-1/2 md:px-8 lg:px-12 lg:py-16">
          <h1 className="text-[clamp(2.5rem,5vw,6rem)] tracking-tighter leading-[1.05] mb-6 md:mb-9">
            {labels.about}
          </h1>
          <h2 className="mb-5 text-balance text-2xl leading-tight italic lg:text-3xl">{about.headline}</h2>
          <Paragraphs text={about.bio} />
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

      <AboutStory />
    </div>
  );
}
