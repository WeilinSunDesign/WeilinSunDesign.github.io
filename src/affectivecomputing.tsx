import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowUpRight, Expand, Minus, Plus, X } from "lucide-react";
import CaseStudyHero from "./components/CaseStudyHero";
import { CaseStudyBody, CaseStudyIntro } from "./components/CaseStudyLayout";
import Header from "./components/Header";
import { CaseStudyNav, CaseStudyHeading, goToSection } from "./components/CaseStudyNav";
import ResponsiveImage from "./components/ResponsiveImage";
import LivingLabPlan from "./components/LivingLabPlan";
import { TechnicalResearch, DesignFramework } from "./components/LivingLabResearch";
import SignalLightDemo from "./components/SignalLightDemo";
import ColourStudy from "./components/signal-light/ColourStudy";
import SignalAssembly from "./components/signal-light/SignalAssembly";
import SignalInterface from "./components/SignalInterface";
import { useLanguage } from "./LanguageContext";
import "./affectivecomputing.css";

const sections = [
  ["overview", "Overview"], ["technical-research", "Technical Research"], ["research", "User Research"],
  ["design-overview", "Design Overview"],
  ["living-lab", "Living Lab"], ["publication", "Published Research"],
  ["exploration", "Design Direction"], ["colour-research", "Colour Research"],
  ["signal-light", "Signal Light"],
  ["interface", "App Design"], ["reflection", "Reflection"],
] as const;
const paper = "https://ieeexplore.ieee.org/document/9597450";
const media = "/future-lab/";
const number = (index: number) => String(index + 1).padStart(2, "0");

const navSections = sections.map(([id, name], i) => ({ id, label: number(i) + " — " + name }));

const introDetails = [
  { label: "Institution", value: <img className="ac-wordmark" src={media + "tsinghua.svg"} width="356" height="50" alt="The Future Laboratory, Tsinghua University" /> },
  { label: "Role", value: "Research intern" },
  { label: "Location", value: "Beijing, China, 2020–2021" },
  { label: "Team research", value: "Literature review, sensor selection, site coordination and VR data collection" },
  { label: "Publication", value: <a className="ac-link" href={paper} target="_blank" rel="noopener noreferrer">ACII 2021 co-author <ArrowUpRight size={14} /></a> },
  { label: "Independent work", value: <>
    <button className="ac-link" onClick={() => goToSection("signal-light")}>Signal Light <ArrowDown size={14} /></button>
    <br />Industrial design and app concept inspired by the research
  </> },
];

function Chapter({ id, children }: { id: (typeof sections)[number][0]; children: ReactNode }) {
  const index = sections.findIndex(([key]) => key === id);
  const label = sections[index][1];
  return (
    <section className="ac-chapter scroll-mt-20 outline-none border-b border-black/15 pt-[56px] pb-[80px] md:pb-[120px] first:pt-2 first:border-t first:pb-[40px] md:first:pb-[56px] last:border-0"
      id={id} tabIndex={-1} aria-labelledby={id + "-title"}>
      <CaseStudyHeading sections={navSections} current={id}>{number(index)} — {label}</CaseStudyHeading>
      {children}
    </section>
  );
}

function Lead({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <div className="ac-grid mb-[48px] md:mb-[64px]">
      <p className="type-eyebrow">{label}</p>
      <div className="@2xl:col-span-3">
        <h3 className="font-inria-serif text-[clamp(1.4rem,2.4vw,2.2rem)] leading-[1.2] tracking-tight mb-[20px]">{title}</h3>
        <p className="font-futura-medium text-[14px] md:text-[15px] leading-relaxed text-black/70 max-w-[600px]">{children}</p>
      </div>
    </div>
  );
}

function Photo({ file, alt, caption, className = "" }: { file: string; alt: string; caption?: string; className?: string }) {
  return (
    <figure className="flex flex-col gap-[6px]">
      <ResponsiveImage className={"w-full h-auto object-cover " + className} src={media + file} alt={alt}
        sizes="(min-width: 1100px) 44vw, (min-width: 768px) calc(100vw - 384px), 92vw" />
      {caption && <figcaption className="font-futura-heavy text-[11px] opacity-40 text-black">{caption}</figcaption>}
    </figure>
  );
}

function Overview() {
  return (
    <Chapter id="overview">
      <Lead label="Research question" title="Can a home notice how we feel?">
        At Tsinghua University, I helped turn a Beijing apartment into a living lab for studying everyday behaviour. That work led me to a more personal question. How can I tell when a housemate might welcome a little company?
      </Lead>
      <div className="grid @xl:grid-cols-3 gap-[16px]">
        {[[270, "Home survey respondents"], [25, "VR study participants"], [1, "Co-authored paper"]].map(([n, label]) =>
          <div key={n} className="border border-black/15 px-[24px] py-[28px]">
            <p className="font-inria-serif leading-none tracking-tight text-[clamp(2rem,4vw,3.5rem)] mb-[10px]">{n}</p>
            <p className="type-body-key">{label}</p>
          </div>)}
      </div>
    </Chapter>
  );
}

// Question 9 was multiple choice. All percentages use the same denominator.
const priorities: [string, number][] = [
  ["Home security", 164], ["Health management", 140], ["Cleaning", 109],
  ["Emergency assistance", 88], ["Energy saving", 71], ["Climate control", 60],
  ["Entertainment", 58], ["Emotional companionship", 12], ["Other", 1],
];

function Research() {
  return (
    <Chapter id="research">
      <div className="ac-grid ac-survey">
        <div>
          <h3 className="type-eyebrow mb-[16px]">What do people expect from a smart home?</h3>
          <p className="type-body">In the team’s survey, people put security and health first. Just 12 of 270 respondents selected emotional companionship. Reading the interview notes, I started looking for ways people already showed care at home.</p>
        </div>
        <figure className="@2xl:col-span-3 border border-black/15 p-4 md:p-6">
          <figcaption className="type-body-key mb-4">Which needs matter most at home?</figcaption>
          <ul>
            {priorities.map(([name, count]) => (
              <li key={name} className="type-body-sm">
                <span>{name}</span>
                <div className="ac-track"><div style={{ width: count / 270 * 100 + "%" }} /></div>
                <span>{(count / 270 * 100).toFixed(1)}%</span>
              </li>
            ))}
          </ul>
          <p className="type-body-sm text-black/50 mt-4">Future Lab smart home survey, 2021. Respondents could select multiple needs (n = 270).</p>
        </figure>
      </div>
      <div className="ac-grid ac-divider">
        <div className="@2xl:col-span-2">
          <h3 className="type-eyebrow mb-[16px]">The quiet hours</h3>
          <p className="type-body-key mb-5">One detail from our shared-home persona stayed with me. Doing laundry late at night could wake a housemate, but asking if they were asleep could wake them too.</p>
          <p className="type-body border-l-2 border-brand pl-4">Only 11 respondents selected shared rental housing. I chose this situation as a design question for further exploration.</p>
        </div>
        <div className="@2xl:col-span-2">
          <Photo file="workshop.webp" className="aspect-[2/1] object-[center_25%]" alt="Mapping household activities and device interactions on a wall" />
        </div>
      </div>
    </Chapter>
  );
}

function LivingLab() {
  return (
    <Chapter id="living-lab">
      <Lead label="Fieldwork" title="An apartment that still felt like home">
        The team wanted to study posture, speech and facial expressions during everyday activities. I worked with researchers and contractors to fit recording equipment around furniture and daily routines, checking progress on weekly site visits.
      </Lead>
      <LivingLabPlan />
      <div className="ac-grid ac-divider">
        <div className="@2xl:col-span-2 grid grid-cols-2 gap-[12px]">
          <Photo file="floor.webp" className="aspect-[4/3]" alt="Triangulated pressure-sensing floor surface" caption="A pressure-sensitive floor for studying gait." />
          <Photo file="cables.webp" className="aspect-[4/3]" alt="Network and power connections during installation" caption="Power and data connections during installation." />
        </div>
        <div className="@2xl:col-span-2">
          <h3 className="type-eyebrow mb-[16px]">Where could a camera go?</h3>
          <p className="type-body">After reviewing other living labs, I compared costs, mounting options and power requirements. A motorised rail could run on mains power, but it needed to fit the wall. I contacted a supplier to check whether they could make a wall-mounted version.</p>
        </div>
      </div>
    </Chapter>
  );
}

function Poster({ src, title, alt, children }: {
  src: string; title: string; alt: string; children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(1);
  return (
    <>
      <button type="button" className="ac-poster" onClick={() => {
        setZoom(1);
        dialog.current?.showModal();
      }}>
        {children}
      </button>
      <dialog className="ac-dialog" ref={dialog} aria-label={title} onClick={e => {
        if (e.target === dialog.current) dialog.current.close();
      }}>
        <div className="ac-tools">
          <span>{title}</span>
          <button aria-label="Zoom out" disabled={zoom === 1} onClick={() => setZoom(zoom - 1)}><Minus size={17} /></button>
          <button aria-label="Zoom in" disabled={zoom === 5} onClick={() => setZoom(zoom + 1)}><Plus size={17} /></button>
          <a aria-label="Open full resolution poster" href={src} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={18} /></a>
          <button aria-label="Close poster" onClick={() => dialog.current?.close()}><X size={20} /></button>
        </div>
        <div className="ac-poster-scroll" tabIndex={0}>
          <img loading="lazy" src={src} style={{ width: zoom * 100 + "%" }} alt={alt} />
        </div>
      </dialog>
    </>
  );
}

function Publication() {
  return (
    <Chapter id="publication">
      <Lead label="VR experiment" title="What does fear look like in motion?">
        In a separate experiment, 25 participants played VR horror games. This let the team study spontaneous gestures. I helped run the sessions and collected video, audio and skeletal data on site.
      </Lead>
      <div className="ac-experiment">
        <Photo file="vr.png" alt="A participant wearing a headset and using two controllers in the VR study" caption="01  /  Participants reacted to events inside the game." />
        <Photo file="setup.png" alt="Annotated capture area with a computer, phone and Kinect camera" caption="02  /  A depth camera recorded movement at 25 frames per second." />
        <Photo file="skeleton.png" alt="Diagram labelling all 25 points on the body" caption="03  /  Each frame tracked 25 skeletal points in three dimensions." />
      </div>
      <div className="ac-grid ac-divider">
        <div className="@2xl:col-span-2">
          <p className="type-eyebrow mb-[16px]">ACII 2021 / Co-author</p>
          <h3 className="type-body-key mb-4">Gesture-based Fear Recognition Using Non-performance Dataset from VR Horror Games</h3>
          <p className="type-body mb-5">The team labelled sequences of movement and compared two models. The bidirectional LSTM achieved <strong className="font-futura-heavy font-normal">71.43% accuracy</strong> in recognising fear in this VR dataset. How well it might work in everyday homes remains an open question.</p>
          <a className="type-body-sm ac-link" href={paper} target="_blank" rel="noopener noreferrer">Read the paper on IEEE Xplore <ArrowUpRight size={14} /></a>
        </div>
        <div className="@2xl:col-span-2">
          <Poster src={media + "poster.webp"} title="ACII 2021"
            alt="ACII poster showing the VR experiment, construction of the gesture dataset and comparison of two fear recognition models">
            <ResponsiveImage src={media + "poster.webp"} sizes="(min-width: 720px) 40vw, 85vw" alt="" />
            <span><Expand size={16} /> Enlarge research poster</span>
          </Poster>
        </div>
      </div>
    </Chapter>
  );
}

function Direction() {
  return (
    <Chapter id="exploration">
      <Lead label="Independent project by Weilin Sun" title="From sensing emotion to sharing it">
        I drew on my internship research to design Signal Light, a lamp and companion app for housemates. I wanted to explore how much a change in light could say without revealing the details of someone’s day.
      </Lead>
      <div className="ac-grid ac-divider">
        <h3 className="type-eyebrow">What can a moving light convey?</h3>
        <ol className="@2xl:col-span-3 space-y-5 max-w-[600px]">
            {[
              ["A day in colour", "I used six colours as a visual vocabulary for this concept. Each stands for a different emotion."],
              ["An orbit for time", "The path of the moon suggested a way to show time passing. One trip around the rail retraces a day in 24 seconds."],
              ["A moment to respond", "The lamp gives a housemate a cue. They can choose whether to ask a question, make tea or simply give someone space."],
            ].map(([title, text], index) => (
              <li key={title} className="border-l-2 border-brand pl-[16px] py-[4px]">
                <p className="type-body-key mb-[6px]">{number(index)} — {title}</p>
                <p className="type-body">{text}</p>
              </li>
            ))}
        </ol>
      </div>
    </Chapter>
  );
}

function ColourResearch() {
  return (
    <Chapter id="colour-research">
      <div className="ac-grid items-center">
        <div className="@2xl:col-span-2 max-w-[470px]">
          <p className="type-eyebrow mb-5">Colour associations</p>
          <h3 className="font-inria-serif text-balance text-[clamp(1.5rem,2.5vw,2.2rem)] leading-[1.2] tracking-tight mb-5">
            What does blue mean?
          </h3>
          <p className="type-body mb-4">
            I mapped the words I associated with seven colours. Yellow sat next to “happy” and “friendly”, blue next to “calm” and “trustworthy”.
          </p>
          <p className="type-body">
            I set orange aside and paired the other six colours with feelings. Yellow still meant happiness, but I chose blue for surprise. If my housemate saw that blue light and thought I felt calm, we’d need to agree on what the colour meant.
          </p>
        </div>
        <div className="ac-map-window @2xl:col-span-2">
          <ResponsiveImage src="/ac-research-05.webp" sizes="(min-width: 1000px) 1120px, 235vw"
            alt="Seven overlapping colours and their associations, including powerful red, sociable orange and mysterious purple." />
        </div>
      </div>
      <ColourStudy />
    </Chapter>
  );
}

function Product() {
  return (
    <Chapter id="signal-light">
      <div className="ac-grid">
        <div>
          <h3 className="type-eyebrow mb-[16px]">A day in 24 seconds</h3>
          <p className="type-body-key mb-4">Press play to watch a day pass in 24 seconds, or drag the timeline to an hour.</p>
          <p className="type-body">This interactive model uses a fictional sequence of emotions to show how the concept works.</p>
        </div>
        <div className="@2xl:col-span-3"><SignalLightDemo /></div>
      </div>
      <SignalAssembly />
      <div className="ac-grid ac-divider">
        <div>
          <h3 className="type-eyebrow mb-[16px]">A small light in a shared room</h3>
          <p className="type-body">I designed a tilted track around a magnetic base. The glowing sphere changes colour as it travels. The rail measures 32 × 27 cm, small enough for a bedside table.</p>
        </div>
        <div className="ac-renders @2xl:col-span-3">
          <Photo file="lamp.webp" alt="Warm yellow Signal Light on a shelf in a softly lit room" />
          <Photo file="spectrum.webp" alt="Product rendering showing the sequence of colours along the rail" />
        </div>
      </div>
      <details className="ac-drawings mt-8 border border-black/15">
        <summary className="type-body-sm flex items-center justify-between gap-3 p-4">Original drawings and dimensions <Plus size={16} aria-hidden /></summary>
        <div className="grid @xl:grid-cols-2 gap-6 items-center p-4 pt-0">
          <Photo file="exploded.webp" alt="Exploded rendering of the shade, bulb, track, battery and magnetic base" caption="Exploded view of the proposed assembly." />
          <Photo file="size.webp" alt="Side elevation of the 32 cm wide and 9 cm high concept" caption="Side view with overall dimensions." />
        </div>
      </details>
    </Chapter>
  );
}

const story = [
  { title: "Coming home", text: "Kim goes straight to his room. Vicky notices he seems quieter than usual.", frames: [
    ["04", "Kim standing alone beside his bed"], ["01", "Vicky glances into the room"],
  ] },
  { title: "Looking back", text: "In my original scenario, Vicky starts Kim’s light and watches the orbit move back through his day.", frames: [
    ["02", "Vicky starts the light from her phone"], ["03", "The lamp begins its orbit from the current time"],
  ] },
  { title: "Checking in", text: "She brings him a hot drink. Whether to talk is still up to Kim.", frames: [
    ["05", "Coloured points trace a day around the lamp"], ["06", "Vicky offers Kim a warm drink"],
  ] },
];

function Reflection() {
  return (
    <Chapter id="reflection">
      <Lead label="Storyboard" title="An evening with Kim and Vicky">
        My storyboard used a familiar moment between housemates to explore what happens after someone sees the light.
      </Lead>
      <div className="ac-story space-y-[32px]">
        {story.map(({title, text, frames}, index) =>
          <article key={title} className="ac-grid">
            <div>
              <h3 className="type-eyebrow mb-[16px]">{number(index)} — {title}</h3>
              <p className="type-body">{text}</p>
            </div>
            <div className="ac-frames @2xl:col-span-3 grid grid-cols-2 gap-2 md:gap-3">
              {frames.map(([id, alt]) =>
                <ResponsiveImage className="w-full" key={id} src={"/ac-storyboard-" + id + ".webp"} alt={alt} sizes="(min-width: 1200px) 35vw, 45vw" />)}
            </div>
          </article>)}
      </div>
      <div className="ac-divider">
        <p className="type-eyebrow tracking-[0.1em] mb-[32px] md:mb-[48px]">Looking back</p>
        <div className="max-w-[680px]">
          <h3 className="font-inria-serif text-[clamp(1.2rem,2vw,1.8rem)] leading-[1.3] tracking-tight mb-[24px] md:mb-[32px]">Who gets to see how I feel?</h3>
          <p className="type-body mb-[20px]">In my original storyboard, Vicky can replay Kim’s day. I never show Kim deciding to share it. That missing step prompted me to redesign the app.</p>
          <p className="type-body">In Quiet, Kim can correct a suggested feeling, share one moment for half an hour or ask for space with the light off. I’d like to test with housemates when a colour feels helpful and when they’d prefer a few words.</p>
        </div>
      </div>
      <ResponsiveImage className="w-full mt-[48px]" src="/ac-product-05.webp" alt="Original illustration of two housemates together beside the glowing light" />
    </Chapter>
  );
}

export default function AffectiveComputingPage() {
  const { labels, language } = useLanguage();
  const introRef = useRef<HTMLElement>(null);
  const { hash } = useLocation();
  useLayoutEffect(() => {
    const id = hash.slice(1);
    const target = id === "signal-assembly" || sections.some(([key]) => key === id) ? document.getElementById(id) : null;
    if (!target) {
      window.scrollTo(0, 0);
      return;
    }
    const scroll = () => window.scrollBy(0, target.getBoundingClientRect().top - 74);
    scroll();
    let active = true;
    document.fonts.ready.then(() => { if (active) scroll(); });
    return () => { active = false; };
  }, [hash]);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add("ac-in-view");
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll(".ac-survey, .ac-story article").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="ac-page min-h-screen w-full bg-my-bg text-black font-serif">
      <div className="fixed top-0 left-0 right-0 z-50"><Header right="projects" /></div>
      <main>
        <CaseStudyHero
          title="Affective Computing in Smart Living Environments"
          tags={["Tsinghua University / Future Lab", "HCI Research", "Living Lab", "ACII 2021", "Interaction Design"]}
          background="/future-lab/quiet-cover.png"
          compactIntro
        />
        <CaseStudyIntro
          sectionRef={introRef}
          image={{ src: "/future-lab/living-lab-orbit.png", alt: "An axonometric view of two housemates connected by Signal Light, with tracked joints and footsteps illustrating the living lab research." }}
          details={introDetails}
          fillScreen
        />
        <CaseStudyNav sections={navSections} />
        <CaseStudyBody wide>
          <div className="@container">
            <Overview />
            <Chapter id="technical-research"><TechnicalResearch /></Chapter>
            <Research />
            <Chapter id="design-overview"><DesignFramework /></Chapter>
            <LivingLab />
            <Publication />
            <Direction />
            <ColourResearch />
            <Product />
            <Chapter id="interface">
              <div className="ac-grid mb-[32px]">
                <h3 className="type-eyebrow">Signal Light · Quiet</h3>
                <p className="@2xl:col-span-3 type-body max-w-[600px]">In this redesign, Kim’s day stays private. Try “My day” to share a single colour, ask for a little quiet or read Vicky’s invitation to tea. Tap inside the prototype or use the menu below each screen to explore both sides of the conversation.</p>
              </div>
              <SignalInterface />
            </Chapter>
            <Reflection />
          </div>
          <div className="pt-[48px]">
            <Link className="font-futura-heavy text-[12px] opacity-30 hover:opacity-100 transition-opacity inline-flex items-center gap-2"
              lang={language} to="/projects"><ArrowLeft size={14} />{labels.backToProjects}</Link>
          </div>
        </CaseStudyBody>
      </main>
    </div>
  );
}
