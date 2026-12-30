import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import Header from "./components/Header";
import CaseStudyHero from "./components/CaseStudyHero";
import { CaseStudyBody, CaseStudyIntro } from "./components/CaseStudyLayout";
import { CaseStudyHeading, CaseStudyNav, goToSection } from "./components/CaseStudyNav";
import ResponsiveImage from "./components/ResponsiveImage";
import { archive, heroTags, lendingRules, navSections, scenes } from "./case-studies/language-echos";
import "./language-echos.css";

const imagePath = (name: string) => `/language-echos/${name}.webp`;
const treeIndex = scenes.findIndex(scene => scene.number === "12");
const twoColumns = "grid items-start lg:grid-cols-2 gap-y-7 gap-x-[clamp(32px,5vw,88px)]";
const feature = "font-inria-serif leading-[1.18] tracking-tight text-[clamp(1.45rem,2.1vw,2.2rem)]";
const smallCaps = "type-eyebrow text-grey-2";
const linkStyle = "font-futura-medium text-[13px] inline-flex items-center gap-1 border-b border-brand hover:border-black transition-colors";

function Section({ id, children }: { id: typeof navSections[number]["id"]; children: ReactNode }) {
  const section = navSections.find(item => item.id === id)!;
  return (
    <section id={id} aria-labelledby={id + "-title"} className="border-t border-black/20 py-12 md:py-20">
      <CaseStudyHeading sections={navSections} current={id}>{section.title}</CaseStudyHeading>
      {children}
    </section>
  );
}

function Plate({ name, caption, alt }: { name: string; caption: string; alt: string }) {
  return (
    <figure>
      <a href={imagePath(name)} target="_blank" rel="noopener noreferrer" aria-label={`Open full image — ${caption}`}>
        <ResponsiveImage src={imagePath(name)} alt={alt} className="w-full" />
      </a>
      <figcaption className="mt-2 flex items-baseline justify-between gap-2 font-futura-medium text-[12px] leading-relaxed text-grey-2">
        {caption}<ArrowUpRight size={12} className="shrink-0" aria-hidden />
      </figcaption>
    </figure>
  );
}

const introDetails = [
  {
    label: "Overview:",
    value: (
      <>
        A neighbourhood library for London’s Chinese communities. Different generations come together
        to use Chinese through{" "}
        <button type="button" onClick={() => goToSection("s-experience")} className="text-brand underline">reading</button>,{" "}
        <button type="button" onClick={() => goToSection("book-workshop")} className="text-brand underline">book workshops</button>{" "}
        and{" "}
        <button type="button" onClick={() => goToSection("s-fieldwork")} className="text-brand underline">cultural events</button>.
      </>
    ),
  },
  {
    label: "The core concept:",
    value: "When a book comes back, what stays with it? One reader leaves a question in the book. Another replies in Chinese. At a workshop, they decide together what to pass on to the next reader.",
  },
  { label: "Year:", value: "2024 project · 2026 field notes" },
  { label: "Programme:", value: "MDes Design Futures, Royal College of Art" },
  { label: "My Role:", value: "Independent research, service design and prototyping" },
];

function Research() {
  return (
    <Section id="s-research">
      <div className={twoColumns}>
        <div className="flex flex-col gap-5">
          <p className={smallCaps}>Interviews · 2024</p>
          <p className="type-body-key">
            I began with a literature review and interviews about what keeps people using Chinese while living abroad.
          </p>
          <p className="type-body">
            One participant had grown up in Paris and seldom needed Chinese at school or work.
            Another was a native speaker who wanted more occasions to use it beyond everyday exchanges.
          </p>
          <p className="type-body">
            For the next round, I spoke to people who still loved writing in Chinese. I wanted to understand
            how often they got to explore a difficult idea in the language. That changed my question.
          </p>
        </div>
        <div className="flex flex-col gap-5">
          <p className={feature}>Who could you talk to in Chinese about a thought you haven’t quite found the words for yet?</p>
          <p className="type-body">
            I imagined a neighbourhood library for London’s Chinese communities in 2050. A line in a book
            could give two strangers a starting point, even if they visited months apart.
          </p>
          <p className="type-decision leading-relaxed">
            The library would give readers a reason to think through an idea, sustain a conversation and put a feeling into words in Chinese.
          </p>
        </div>
      </div>
      <div className="mt-10">
        <Plate name="scenario" alt="A collage of London and its libraries connects language use, cultural activity and intergenerational exchange."
          caption="My 2024 scenario for London’s Chinese communities in 2050" />
      </div>
    </Section>
  );
}

function BorrowingStory({ onBorrow }: { onBorrow: () => void }) {
  const tree = scenes[treeIndex];
  return (
    <Section id="s-experience">
      <p className={smallCaps}>An imagined loan · London, 2050</p>
      <div className="mt-5 mb-9 max-w-[700px] flex flex-col gap-4">
        <p className={feature}>“What use is drawing?”</p>
        <p className="type-body-key">
          A young Londoner is trying to answer their father’s question. At the library they find a story
          about a carpenter who walks straight past a tree.
        </p>
        <p className="type-body-sm text-grey-2">
          This is a fictional exchange in Chinese, told here in English.
        </p>
      </div>
      <div className={twoColumns}>
        <Plate name="reading" caption="Reading concept · A highlighted character opens a word note."
          alt="A reader points to a character in the opening line of the Zhuangzi, above an English subtitle." />
        <div className="flex flex-col gap-4">
          <h3 className={smallCaps}>A book to borrow</h3>
          <p className="type-body">
            The reader chooses a paper copy of the <em>Zhuangzi</em> from a visual guide and pairs it with a
            headset. Inside <em>Free and Easy Wandering</em>, the opening chapter, English subtitles and word notes
            help them follow the Chinese.
          </p>
          <p className="type-body">
            The last scene takes them under a crooked tree. The carpenter sees no good timber.
            Zhuangzi sees a place to rest. The reader recognises their father’s question in the word “use”.
          </p>
        </div>
      </div>
      <div className={twoColumns + " my-12 lg:my-20"}>
        <div className="flex flex-col gap-5">
          <h3 className={smallCaps}>A question to leave behind</h3>
          <p className="type-body">
            At the tree, the reader tries to put their frustration into Chinese. Before returning the book,
            they choose to share one note with the next reader.
          </p>
          <blockquote className="type-decision leading-relaxed">“{tree.note}”</blockquote>
          <p className="type-body">
            Weeks later, a retired reader opens the note at the same tree. They leave a reply.
          </p>
          <blockquote className="type-decision leading-relaxed">“{tree.reply}”</blockquote>
        </div>
        <Plate name="interpretation" caption="Original VR sketch · A note belongs to a particular place in the text."
          alt="A handwritten note floats inside a bubble above the northern sea." />
      </div>
      <div id="book-workshop" className={twoColumns + " scroll-mt-24 items-center"}>
        <Plate name="workshop" caption="Book workshop · Readers bring different interpretations to the same table."
          alt="Illustration of readers sharing a table inside a multilevel library." />
        <div className="flex flex-col gap-4">
          <h3 className={smallCaps}>A reason to return</h3>
          <p className="type-body">
            The young reader comes back for the reply. Their first thought was “Drawing is useful too.”
            They try again in Chinese. “Why do I have to prove that drawing is useful to be allowed to love it?”
          </p>
          <p className="type-body">
            A librarian invites both readers to a workshop. A guest scholar brings another reading of the passage.
            The group sketches the tree twice, once through the carpenter’s eyes and once from the shade beneath it.
          </p>
          <p className="type-body">
            The group agrees to add the sketches and one question to the library’s copy. The next reader
            can find them under the tree.
          </p>
        </div>
      </div>
      <div className="mt-10 border-t border-black/20 pt-10 text-center">
        <p className={smallCaps}>Returned with the book · A question for the next reader</p>
        <blockquote className={feature + " max-w-[24em] mx-auto mt-4"}>“{tree.question}”</blockquote>
        <button type="button" className={linkStyle + " mt-6"} onClick={onBorrow}>
          Open the next reader’s copy <ArrowDown size={14} aria-hidden />
        </button>
      </div>
    </Section>
  );
}

// The same location can carry a passage, correspondence and an agreed workshop record.
// Each layer has its own author. Changing the view never writes back to the text.
const layers = ["The text", "Readers’ notes", "Community memory"];
function Circulation() {
  const [sceneIndex, setSceneIndex] = useState(treeIndex);
  const [layer, setLayer] = useState(0);
  const scene = scenes[sceneIndex];

  function openNextLoan() {
    setSceneIndex(treeIndex);
    setLayer(2);
    goToSection("borrowed-copy");
  }

  return (
    <>
      <BorrowingStory onBorrow={openNextLoan} />
      <Section id="s-collection">
        <p className="type-body-key max-w-[680px] mb-4">
          A library could collect the different ways a neighbourhood reads a book. I would keep the author’s text,
          individual interpretations and the community’s work distinct. A reader could open any one of the three.
        </p>
        <p className="type-body max-w-[680px]">
          Try the three views below, then turn to another passage. I used four stills and English retellings from
          my twelve-scene 3D reading prototype. The correspondence and workshop contributions are illustrative.
        </p>
        <div className="echo-copy mt-9" id="borrowed-copy" role="group" aria-label="Example of a returned book">
          <div className="flex flex-wrap gap-y-2 items-baseline justify-between pb-4 border-b border-black/40">
            <h3 className="font-inria-serif text-2xl tracking-tight italic">Free and Easy Wandering</h3>
            <span className={smallCaps}>Zhuangzi · Chapter I</span>
          </div>
          <div className="echo-views" role="group" aria-label="Layers of the collection">
            {layers.map((name, i) => (
              <button type="button" key={name} aria-pressed={layer === i} aria-controls="collection-layer"
                onClick={() => setLayer(i)}>{name}</button>
            ))}
          </div>
          <div className="grid gap-y-6 lg:grid-cols-2 lg:gap-x-9 pt-7 pb-8">
            <div>
              <ResponsiveImage src={imagePath(`scene-${Number(scene.number)}`)} alt={scene.alt}
                className="w-full aspect-video object-cover" sizes="(min-width:1024px) 40vw, 92vw" />
              <div className="mt-3 flex justify-between items-center gap-3">
                <div aria-live="polite">
                  <p className={smallCaps}>Scene {scene.number} / 12</p>
                  <p className="type-body-key">{scene.title}</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" aria-label="Previous passage" className="echo-turn"
                    onClick={() => setSceneIndex(i => (i + scenes.length - 1) % scenes.length)}>
                    <ArrowLeft size={18} strokeWidth={1.5} />
                  </button>
                  <button type="button" aria-label="Next passage" className="echo-turn"
                    onClick={() => setSceneIndex(i => (i + 1) % scenes.length)}>
                    <ArrowRight size={18} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
            <div aria-live="polite" id="collection-layer" className="self-center">
              {layer === 0 && (
                <>
                  <h4 className={smallCaps}>From the book · English retelling</h4>
                  <blockquote className="mt-4 font-inria-serif text-[clamp(1.2rem,1.6vw,1.7rem)] leading-[1.38] tracking-tight">
                    {scene.passage}
                  </blockquote>
                </>
              )}
              {layer === 1 && (
                <>
                  <h4 className={smallCaps}>A reader’s note</h4>
                  <blockquote className="type-body-key mt-2">“{scene.note}”</blockquote>
                  <div className="mt-5 ml-5 border-l-2 border-brand pl-5">
                    <h4 className={smallCaps}>A reply</h4>
                    <blockquote className="type-body-key mt-2">“{scene.reply}”</blockquote>
                  </div>
                </>
              )}
              {layer === 2 && (
                <>
                  <h4 className={smallCaps}>From the workshop · A question to pass on</h4>
                  {sceneIndex === treeIndex && (
                    <img src="/language-echos/tree-study.svg" className="w-full my-3" loading="lazy" width="800" height="300"
                      alt="Two imagined workshop sketches show a crooked trunk against a carpenter’s straight lines, then a person resting beneath its branches." />
                  )}
                  <blockquote className="mt-3 font-inria-serif text-[clamp(1.2rem,1.6vw,1.7rem)] leading-[1.38] tracking-tight">
                    “{scene.question}”
                  </blockquote>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="mt-14 lg:mt-20">
          <p className={smallCaps}>Proposed lending rules</p>
          <h3 className={feature + " mt-3 mb-6"}>Who decides what stays?</h3>
          <p className="type-body max-w-[640px] mb-7">
            A note meant for one person could feel very different on a public shelf. I would let readers choose
            who hears their words and how long the library keeps them.
          </p>
          <dl className="border-b border-black/15">
            {lendingRules.map(([term, definition]) => (
              <div key={term} className="grid border-t border-black/15 gap-y-1 py-4 md:grid-cols-[28%_1fr] md:gap-x-6 lg:py-5">
                <dt className="type-body-key">{term}</dt>
                <dd className="type-body max-w-[43em]">{definition}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </>
  );
}

function Fieldwork() {
  return (
    <Section id="s-fieldwork">
      <div className={twoColumns}>
        <div>
          <p className={smallCaps}>Field note · Chinese New Year 2026</p>
          <p className="type-body-sm mt-2">Old Spitalfields Market, London</p>
          <p className={feature + " mt-7 max-w-[16em]"}>
            A visitor came back a year later with something to teach me.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <p className="type-body">
            At my calligraphy workshop, I watched people pick up a brush for the first time.
            Children copied the movement of each stroke. Between characters, people started talking.
          </p>
          <p className="type-body">
            One visitor had attended the previous year. This time, she told me about the Chinese calendar
            she had been studying. It was the year of the Fire Horse, and she was a Fire Dragon.
            She was planning her first trip to China after retirement.
          </p>
          <p className="type-body-key">I had come to teach calligraphy. For a few minutes, I was the one listening.</p>
        </div>
      </div>
      <div className="mt-9 lg:mt-14 border-t border-black/15 pt-8">
        <p className={smallCaps}>Rethinking the invitation</p>
        <p className="type-body mt-3 mb-7 max-w-[650px]">
          In my original service map, a reader had to interact with a VR book before joining its workshop.
          The market suggested another route. A festival, language class or performance could bring someone
          to the table with a question of their own.
        </p>
        <div className="flex flex-col gap-4">
          {[
            ["2024 proposal", "Read a passage", "Leave a note", "Meet other readers"],
            ["A second route", "Join a workshop", "Bring a question", "Find a book together"],
          ].map(([label, ...steps]) => (
            <div className="echo-route" key={label}>
              <p className={smallCaps}>{label}</p>
              <ol>
                {steps.map((step, i) => <li key={step} className="type-body-sm">
                  {i > 0 && <ArrowRight className="text-brand shrink-0" size={18} aria-hidden />}{step}
                </li>)}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Trial() {
  return (
    <Section id="s-trial">
      <p className={smallCaps}>A proposed pilot</p>
      <p className={feature + " mt-4 mb-9 max-w-[27em]"}>
        Would you come back to find out how a stranger answered your question?
      </p>
      <div className={twoColumns}>
        <div className="flex flex-col gap-4">
          <p className="type-body">
            I would invite six to ten people of different ages and levels of confidence in Chinese to read about
            the crooked tree. Each person could leave an anonymous question, answer someone else’s,
            or choose to just read.
          </p>
          <p className="type-body">
            A week or two later, I would invite them back to read the replies and revisit their first thoughts.
            Together they could decide whether to leave anything for the next group.
          </p>
        </div>
        <div className="border-l-2 border-brand pl-5">
          <h3 className={smallCaps}>What I would listen for</h3>
          <ul className="flex flex-col gap-4 mt-4 type-body-key">
            <li>Does someone rethink a passage after reading another person’s note?</li>
            <li>Do readers of different generations choose to keep talking in Chinese?</li>
            <li>Can they put a feeling into words that they struggled to express the first time?</li>
            <li>Who finds it hard to join in, and what would help?</li>
          </ul>
        </div>
      </div>
      <p className="type-body mt-9 max-w-[640px]">
        Two visits could tell me whether this exchange matters enough for people to return.
        Understanding how families use Chinese across generations would take years.
      </p>
      <details className="echo-archive mt-12">
        <summary className="flex items-center justify-between type-subhead border-y border-black/20 py-5">
          Original RCA project archive · 2024 <Plus size={18} strokeWidth={1.5} aria-hidden />
        </summary>
        <p className="type-body my-6 max-w-[620px]">
          The original roadmap imagined trials at one to three London libraries, followed by a network of
          community branches and a long-term study of language use. These are the drawings and plans from my degree project.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-3">
          {archive.map(([name, title]) => (
            <a key={name} className="type-body-sm flex items-center gap-4 py-2 hover:underline underline-offset-4 decoration-brand"
              href={imagePath(name)} target="_blank" rel="noopener noreferrer">
              <ResponsiveImage src={imagePath(name)} className="w-20 shrink-0" sizes="80px" alt="" />
              <span>{title}</span><ArrowUpRight size={14} className="ml-auto shrink-0" aria-hidden />
            </a>
          ))}
        </div>
      </details>
    </Section>
  );
}

export default function LanguageEchos() {
  const introRef = useRef<HTMLElement>(null);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  return (
    <div className="echo-case min-h-screen w-full bg-my-bg text-black font-serif">
      <div className="fixed top-0 left-0 right-0 z-50">
        <Header right="projects" />
      </div>

      <CaseStudyHero
        title="Language Echos — A Community Library for 2050"
        tags={heroTags}
        background={imagePath("hero-wide")}
        compactIntro
      />

      <CaseStudyIntro
        sectionRef={introRef}
        image={{ src: imagePath("intro"), alt: "Isometric model of the library with reading terraces, benches and bookshelves." }}
        details={introDetails}
        fillScreen
      />

      <div className="relative">
        <CaseStudyNav sections={navSections} />
        <CaseStudyBody wide>
          <Research />
          <Circulation />
          <Fieldwork />
          <Trial />
          <div className="border-t border-black/20 pt-8">
            <Link to="/projects" className="font-futura-heavy text-[12px] opacity-50 hover:opacity-100 transition-opacity inline-flex items-center gap-2">
              <ArrowLeft aria-hidden size={14} strokeWidth={1.5} /> Back to projects
            </Link>
          </div>
        </CaseStudyBody>
      </div>
    </div>
  );
}
