import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "./components/Header";
import CaseStudyHero from "./components/CaseStudyHero";
import { CaseStudyBody, CaseStudyIntro } from "./components/CaseStudyLayout";
import { CaseStudyNav, CaseStudyHeading, goToSection } from "./components/CaseStudyNav";
import { useLanguage } from "./LanguageContext";
import Experience from "./components/movement/Experience";
import Figure from "./components/movement/Figure";
import { Archive, TimeStudy } from "./components/movement/Studies";
import { gesture, project, seconds } from "./components/movement/trace";
import "./movement.css";

const sections = [
  { id: "question", label: "01 — The Question" },
  { id: "experience", label: "02 — The Experience" },
  { id: "space-time", label: "03 — Space and Time" },
  { id: "experiment", label: "04 — The Original Experiment" },
  { id: "beyond", label: "05 — Beyond the Present" },
  { id: "reflection", label: "06 — Reflection" },
];

function Chapter({ index, children }: { index: number; children: ReactNode }) {
  const { id, label } = sections[index];
  return (
    <section className="mv-chapter" id={id} aria-labelledby={id + "-title"}>
      <CaseStudyHeading current={id} sections={sections}>
        {label}
      </CaseStudyHeading>
      {children}
    </section>
  );
}

function Projections() {
  const dots = Array.from({ length: 135 }, (_, i) => {
    const time = (i * seconds) / 134;
    return gesture(time).map((p) => ({ ...p, time }));
  }).flat();
  return (
    <div className="mv-triptych">
      {[0, -0.78, -Math.PI / 2].map((yaw, i) => (
        <figure key={yaw}>
          <svg
            viewBox="-116 -85 232 170"
            role="img"
            aria-label={
              [
                "Front view of the gesture",
                "Oblique view showing movement through time",
                "Side view separating the gesture by time",
              ][i]
            }
          >
            {dots.map((p, j) => {
              const q = project(p, { yaw, pitch: i === 1 ? 0.31 : 0, zoom: 1 }, seconds);
              return (
                <circle
                  key={j}
                  cx={q.x * 113}
                  cy={q.y * 122}
                  r={0.6 + ((j * 73) % 41) / 22}
                  fill={["#ffb4b4", "#ffb478", "#ff78b4", "#ff7878"][j % 4]}
                  opacity={0.5 + q.z * 0.32}
                />
              );
            })}
          </svg>
          <figcaption>
            {["Front · position", "Oblique · position and time", "Side · height over time"][i]}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function Movement() {
  const introRef = useRef<HTMLElement>(null);
  const { hash } = useLocation();
  const { labels, language } = useLanguage();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    if (sections.some((s) => "#" + s.id === hash)) {
      const target = document.getElementById(hash.slice(1));
      if (target) window.scrollTo(0, target.getBoundingClientRect().top - 80);
    }
  }, [hash]);

  return (
    <div className="mv-page bg-my-bg text-black">
      <div className="fixed top-0 inset-x-0 z-50">
        <Header right="projects" />
      </div>
      <main>
        <CaseStudyHero compactIntro title="MOVEMENT — Traces of Existence"
          tags={["Interactive Art", "Creative Coding", "Independent Project", "2023"]}
          background="/movement/cover.webp" backgroundLayer={<Figure />} />
        <CaseStudyIntro fillScreen sectionRef={introRef}
          image={{ src: "/movement/camera-and-trace.webp", alt: "Three moments from the original camera test, each paired with the particles the movement produced." }}
          details={[
            { label: "Artist", value: "Weilin Sun" },
            { label: "Project", value: "Independent interactive artwork" },
            { label: "My role", value: "Concept, creative coding and testing" },
            { label: "Original · 2023", value: "Camera, Processing, Java and BlobDetection" },
            { label: "Web edition · 2026", value: "TypeScript, Canvas and optional camera input" },
            { label: "Experience", value: <button className="mv-entry-link" onClick={() => goToSection("mv-entry")}>Enter the artwork <ArrowDown size={14} /></button> },
          ]} />
        <CaseStudyNav sections={sections} />
        <CaseStudyBody wide>
        <div className="mv-body">
          <Chapter index={0}>
            <div className="mv-question">
              <p className="mv-statement">When I leave a room, what stays behind?</p>
              <div>
                <p className="type-body-key">
                  I walk to the window, pause, then turn back. The room looks empty again. But I keep
                  wondering what someone who could see all those moments at once would see.
                </p>
                <p className="type-body">
                  In 2023 I used a camera and Processing to see how long a gesture could last. Each gesture
                  released a handful of particles that kept falling after I had stopped. In 2026 I returned to
                  the sketch with another question. What shape would the walk itself have if I could turn it
                  in my hands?
                </p>
              </div>
            </div>
          </Chapter>
          <Chapter index={1}>
            <div className="mv-intro" id="mv-entry">
              <p className="type-body-key">Leave a trace in 15 seconds.</p>
              <p className="type-body">
                Watch the demo, choose Draw to use a finger or mouse, or turn on your camera. Select Capture
                15s and move. When the timer ends, drag to turn your sculpture, replay it or save a still.
              </p>
            </div>
            <Experience />
            <p className="mv-privacy">
              Camera access is optional. The web edition detects movement by comparing frames on your device.
              It never saves or uploads video. Only particle positions, colours, sizes and timing are kept in
              memory for playback.
            </p>
            <div className="mv-modes">
              {[
                ["Presence", "Move, then stop. The particles fall and bounce before fading away."],
                ["Memory", "Repeat a gesture. Its new path crosses the fading trace of the last one."],
                ["Beyond", "Turn the trace sideways. Each moment occupies a different depth."],
              ].map(([name, description]) => (
                <div key={name}>
                  <h3>{name}</h3>
                  <p className="type-body">{description}</p>
                </div>
              ))}
            </div>
          </Chapter>
          <Chapter index={2}>
            <div className="mv-row">
              <div>
                <p className="type-eyebrow">A change of viewpoint</p>
                <p className="type-body-key">
                  Draw a circle twice in the air. From the front the two movements look like one.
                </p>
                <p className="type-body">
                  Turn the diagram. The sheets are three seconds apart. The two circles separate into a spiral
                  because I use the third axis for time. The camera supplies only horizontal and vertical
                  positions.
                </p>
              </div>
              <TimeStudy />
            </div>
          </Chapter>
          <Chapter index={3}>
            <Archive />
          </Chapter>
          <Chapter index={4}>
            <div className="mv-intro">
              <p className="type-body-key">One gesture, three views</p>
              <p className="type-body">
                In the web edition, I can keep the positions where the particles first appeared. These views
                use the same 15 seconds of the demo. From the side, the distance between points shows how
                quickly a hand rose or fell.
              </p>
            </div>
            <Projections />
            <button className="mv-link" onClick={() => goToSection("mv-entry")}>
              Make your own trace <ArrowUpRight size={16} />
            </button>
          </Chapter>
          <Chapter index={5}>
            <div className="mv-question">
              <p className="mv-statement">I can step out of the frame and still see where I was.</p>
              <div>
                <p className="type-body-key">
                  I imagined a higher-dimensional observer who could see every path through a room. Making the
                  work showed me just how much a trace leaves out.
                </p>
                <p className="type-body">
                  A camera misses movements outside its frame. A pause can disappear when the image stops
                  changing. Two people can cross the same space and leave almost identical marks. What stays
                  with me is the gap between the shape on screen and the experience of being there.
                </p>
              </div>
            </div>
          </Chapter>
          <Link to="/projects#creative-coding" className="mv-link" lang={language}>
            <ArrowLeft size={16} />
            {labels.backToProjects}
          </Link>
        </div>
        </CaseStudyBody>
      </main>
    </div>
  );
}
