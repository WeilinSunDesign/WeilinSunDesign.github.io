import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { CaseStudyHeading, CaseStudyNav } from "./components/CaseStudyNav";
import Header from "./components/Header";
import ResponsiveImage from "./components/ResponsiveImage";
import { useLanguage } from "./LanguageContext";

const resumes = [
  { label: "chineseCv", file: "/Weilin_Sun_Product_Designer_ZH.pdf", preview: "/resume-previews/zh-1.webp" },
  { label: "englishCv", file: "/Weilin_Sun_Product_Designer.pdf", preview: "/resume-previews/en-1.webp" },
] as const;

const splitLayout = "grid gap-5 md:grid-cols-[2fr_3fr] md:gap-10 lg:gap-16";
const statement = "type-section-title text-balance italic leading-[1.12] text-black";
const sectionNumber = (index: number) => String(index + 1).padStart(2, "0");

function Paragraphs({ text }: { text: string[] }) {
  return (
    <div className="type-body flex max-w-[68ch] flex-col gap-4">
      {text.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </div>
  );
}

function ProfileLinks() {
  const { portfolio: { personal } } = useLanguage();
  const linkClass = "inline-flex min-h-10 items-center gap-1 font-sans text-[13px] tracking-wider transition-colors hover:text-brand";

  return (
    <div className="flex flex-wrap gap-x-6">
      {personal.links.map(({ label, href }) => href.startsWith("/#/") ? (
        <Link key={href} to={href.slice(2)} className={linkClass}>
          {label}<ArrowDown size={14} aria-hidden />
        </Link>
      ) : (
        <a key={href} href={href} className={linkClass}>
          {label}<ArrowUpRight size={14} aria-hidden />
        </a>
      ))}
    </div>
  );
}

function Introduction() {
  const { labels, portfolio: { about, personal } } = useLanguage();
  const [intro, ...bio] = about.bio;

  return (
    <div className="grid border-b border-black md:grid-cols-2 lg:min-h-[clamp(620px,50vw,900px)]">
      <div className="self-center px-6 py-9 md:px-12 lg:self-end lg:pt-12 lg:pb-0">
        <p className="mb-4 font-futura-light text-sm uppercase tracking-widest">{labels.about}</p>
        <h1 className="font-futura-heavy text-[clamp(3rem,6vw,7rem)] leading-[0.95] tracking-tighter [&:lang(zh)]:font-bold">
          {personal.name}
        </h1>
        <p className="mt-4 mb-6 text-[clamp(1.4rem,2.35vw,2.5rem)] leading-tight text-balance italic">
          {about.headline}
        </p>
        <p className="type-body-key max-w-[54ch]">{intro}</p>
      </div>

      <div className="relative aspect-[4/3] border-y border-black md:col-start-2 md:row-start-1 md:aspect-auto md:min-h-[42vw] md:border-y-0 md:border-l lg:row-span-2 lg:min-h-0">
        <ResponsiveImage
          src={about.photo}
          alt={personal.name}
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1920px) 960px, (min-width: 768px) 50vw, 100vw"
          className="absolute inset-0 block h-full w-full object-cover"
        />
      </div>

      <div className="px-6 pt-8 pb-6 md:col-span-2 md:border-t md:border-black md:px-12 lg:col-span-1 lg:border-0 lg:pt-4 lg:pb-10">
        <Paragraphs text={bio} />
        <div className="mt-5 lg:mt-8"><ProfileLinks /></div>
      </div>
    </div>
  );
}

function Skills() {
  const { portfolio: { about } } = useLanguage();
  return (
    <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
      {about.skills.map(({ category, items }) => (
        <div key={category}>
          <h3 className="type-subhead mb-4 font-futura-heavy uppercase tracking-wide">{category}</h3>
          <ul className="flex flex-wrap gap-2">
            {items.map(skill => (
              <li key={skill} className="type-chip rounded-full border border-black px-3 py-1 text-black/75 [&:lang(zh)]:text-xs">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Resumes() {
  const { labels } = useLanguage();
  return (
    <div className="grid items-start gap-8 md:grid-cols-2">
      {resumes.map(({ label, file, preview }) => (
        <article key={label} className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="type-subhead font-futura-heavy uppercase tracking-wide">{labels[label]}</h3>
            <a
              href={file}
              download
              aria-label={`${labels.downloadCv} · ${labels[label]}`}
              className="type-chip inline-flex min-h-10 items-center gap-2 rounded-full border border-black px-4 py-2 transition-colors hover:border-brand hover:bg-brand"
            >
              {labels.downloadCv}<ArrowDown size={14} aria-hidden />
            </a>
          </div>
          <a href={file} target="_blank" rel="noopener noreferrer" className="block border border-black/25 bg-white transition-colors hover:border-black">
            <ResponsiveImage
              src={preview}
              alt={labels[label]}
              sizes="(min-width: 1920px) 752px, (min-width: 1280px) calc(50vw - 208px), (min-width: 1024px) calc(50vw - 112px), (min-width: 768px) calc(50vw - 64px), calc(100vw - 48px)"
              className="block w-full"
            />
          </a>
        </article>
      ))}
    </div>
  );
}

function Journey({ subtitle }: { subtitle: string }) {
  const { portfolio: { about: { journey } } } = useLanguage();
  return (
    <>
      <div className={`${splitLayout} mb-8 items-center md:mb-12`}>
        <h3 className={statement}>{subtitle}</h3>
        <p className="type-body-key max-w-[48ch]">{journey.opening}</p>
      </div>

      <ol className="divide-y divide-black/15 border-y border-black/15">
        {journey.stages.map(({ title, place, paragraphs }, index) => (
          <li key={title} className={`${splitLayout} py-8 md:py-10`}>
            <div>
              <p className="type-eyebrow mb-3 text-grey-2">{sectionNumber(index)} &nbsp; / &nbsp; {place}</p>
              <h4 className="text-2xl leading-tight text-balance lg:text-3xl">{title}</h4>
            </div>
            <Paragraphs text={paragraphs} />
          </li>
        ))}
      </ol>

      <div className="pt-10 text-center md:pt-14">
        <ol className="mx-auto flex max-w-[920px] flex-wrap items-center justify-center gap-x-3 gap-y-2 font-futura-heavy text-base lg:gap-x-5 lg:text-xl">
          {journey.path.map((label, index) => (
            <li key={label} className="flex items-center gap-3 lg:gap-5">
              {index > 0 && <ArrowRight aria-hidden size={18} className="text-brand" />}
              {label}
            </li>
          ))}
        </ol>
        <p className="type-body mx-auto mt-8 max-w-[68ch] text-balance">{journey.reflection}</p>
        <p className="mx-auto mt-4 max-w-[46ch] text-xl leading-snug text-balance italic md:text-3xl">{journey.question}</p>
      </div>
    </>
  );
}

function Principles() {
  const { portfolio: { about: { principles } } } = useLanguage();
  return (
    <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
      {principles.items.map(({ title, text }, index) => (
        <li key={title} className="border-t border-black pt-4">
          <span className="mb-3 block font-futura-heavy text-sm text-grey-2">{sectionNumber(index)}</span>
          <h3 className="mb-4 text-2xl leading-tight text-balance">{title}</h3>
          <p className="type-body">{text}</p>
        </li>
      ))}
    </ol>
  );
}

function Exploring() {
  const { portfolio: { about: { exploring } } } = useLanguage();
  return (
    <div className={splitLayout}>
      <h3 className={statement}>{exploring.heading}</h3>
      <div>
        <Paragraphs text={exploring.paragraphs} />
        <ul className="type-body-key my-6 max-w-[60ch] divide-y divide-black/15 border-y border-black/15">
          {exploring.topics.map(topic => (
            <li key={topic} className="flex items-center gap-3 py-2">
              <ArrowRight aria-hidden size={16} className="shrink-0 text-brand" />{topic}
            </li>
          ))}
        </ul>
        <p className="type-decision max-w-[68ch] leading-relaxed">{exploring.conclusion}</p>
      </div>
    </div>
  );
}

export default function AboutMe() {
  const location = useLocation();
  const { labels, language, portfolio: { about } } = useLanguage();
  const { journey, ethos, principles, exploring } = about;
  const [journeyTitle, journeySubtitle] = journey.title.split(" — ");
  const sections = [
    { id: "skills", label: labels.skills, content: <Skills /> },
    { id: "cv", label: labels.cv, content: <Resumes /> },
    { id: "journey", label: journeyTitle, content: <Journey subtitle={journeySubtitle} /> },
    {
      id: "ethos", label: ethos.title,
      content: (
        <div className={splitLayout}>
          <h3 className={statement}>{ethos.heading}</h3>
          <Paragraphs text={ethos.paragraphs} />
        </div>
      ),
    },
    { id: "principles", label: principles.title, content: <Principles /> },
    { id: "exploring", label: exploring.title, content: <Exploring /> },
  ];

  useEffect(() => {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen w-full bg-my-bg font-serif text-black">
      <Header />
      <main className="mx-auto max-w-[1920px] [&:lang(zh)_.italic]:not-italic">
        <Introduction />
        <CaseStudyNav sections={sections} ariaLabel={labels.about} />
        <div className="px-6 md:px-12 lg:px-24 xl:px-[192px]">
          {sections.map(({ id, label, content }, index) => (
            <section key={id} id={id} aria-labelledby={`${id}-title`}
              className="scroll-mt-12 border-b border-black/15 py-10 last:border-0 md:scroll-mt-16 md:py-14">
              <CaseStudyHeading sections={sections} current={id}
                ariaLabel={language === "zh-CN" ? "跳转到章节" : "Jump to section"}>
                {sectionNumber(index)} — {label}
              </CaseStudyHeading>
              {content}
            </section>
          ))}
        </div>
        <footer className="border-t border-black px-6 md:px-12">
          <p className="type-display mx-auto max-w-[11em] py-14 text-center leading-[1.18] text-balance italic md:py-24">
            {about.closing}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/15 py-4 md:py-6">
            <ProfileLinks />
            <Link to="/about" className="inline-flex size-10 items-center justify-center rounded-full border border-black transition-colors hover:border-brand hover:bg-brand"
              aria-label={language === "zh-CN" ? "返回顶部" : "Back to top"}>
              <ArrowUp aria-hidden size={18} />
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
