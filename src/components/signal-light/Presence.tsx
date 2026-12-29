import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { useStage } from "./useStage";
import Fallback from "./Fallback";
import ResponsiveImage from "../ResponsiveImage";

const resting = { day: 0, colour: "#ffce90" };
const moments = [
  ["Kim shares one colour from his day. He’s too tired to talk.", "Kim sits hunched on the edge of his bed, his backpack still at his feet."],
  ["Vicky pours tea for two, then pauses. Should she knock?", "Vicky looks towards the closed door, a teapot in her hands."],
  ["She sets the pot down and touches the base of her lamp.", "Two cups steam beside Vicky’s hand as she touches the white dome."],
  ["A warm light catches Kim’s eye. His shoulders soften.", "Kim looks up at the amber glow beside his bed."],
];

export default function Presence({ trigger }: { trigger: Ref<() => void> }) {
  const [active, setActive] = useState(false);
  const [brightness, setBrightness] = useState(0);
  const { canvas, status } = useStage({ ...resting, brightness });
  const preview = useRef<HTMLButtonElement>(null);

  useImperativeHandle(trigger, () => () => {
    preview.current?.focus({ preventScroll: true });
    preview.current?.scrollIntoView({ block: "center", behavior: "instant" });
    setActive(true);
  }, []);

  useEffect(() => {
    if (!active || status === "waiting") return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let frame: number;
    function tick(now: number) {
      const progress = Math.min(1, (now - start) / 4800);
      if (progress >= 1) {
        setBrightness(0);
        setActive(false);
        return;
      }
      // A brief rise and a longer fade, with no repeat.
      const t = progress < .38 ? progress / .38 : (1 - progress) / .62;
      setBrightness(reduced ? .8 : t * t * (3 - 2 * t));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, status]);

  return (
    <div className="ac-grid ac-divider items-center">
      <div>
        <h3 className="font-inria-serif text-[clamp(2rem,3vw,3rem)] tracking-tight mb-4">“I’m here.”</h3>
        <p className="type-body mb-4">How can Vicky let Kim know she’s there without interrupting his evening? One touch sends a glow that slowly fades. There’s no sound, no message and no need to reply.</p>
        <p className="type-body">If Kim asks for quiet, the light stays off.</p>
      </div>
      <figure className="@2xl:col-span-3 min-w-0 font-futura-medium">
        <button type="button" ref={preview} onClick={() => setActive(true)}
          aria-label="Preview one glow on Kim’s lamp" aria-disabled={active}
          className="relative block w-full aspect-[2/1] overflow-hidden bg-[#252528]">
          {status === "fallback" ?
            <div aria-hidden style={{ filter: "brightness(" + (.55 + .55 * brightness) + ")" }}>
              <Fallback {...resting} />
            </div> :
            <canvas ref={canvas} className="block size-full" aria-hidden />}
          {status === "waiting" && <span className="absolute inset-0 grid place-items-center text-white">Loading…</span>}
        </button>
        <figcaption className="mt-3 text-sm text-[#344e48]" aria-live="polite">
          {active ? "Kim’s lamp · One warm glow" : "Tap the lamp base to preview what Kim sees."}
        </figcaption>
      </figure>
      <ol className="@2xl:col-span-4 grid gap-5 @md:grid-cols-2 @4xl:grid-cols-4" aria-label="I’m here storyboard">
        {moments.map(([caption, alt], i) => (
          <li key={caption}>
            <div className="aspect-square overflow-hidden">
              <ResponsiveImage src="/future-lab/presence-tea.png" alt={alt}
                className="block w-[200%] max-w-none"
                style={{ transform: `translate(${i % 2 * -50}%, ${i >= 2 ? -50 : 0}%)` }}
                sizes="(min-width: 1100px) 50vw, 120vw" />
            </div>
            <p className="type-body-sm mt-3">{caption}</p>
          </li>
        ))}
        <li className="col-span-full">
          <ResponsiveImage src="/future-lab/presence-evening.png" className="block w-full"
            alt="On opposite sides of the wall, Vicky cradles her tea and Kim rests against a pillow. A second cup waits beside the lamp." />
          <p className="mt-5 text-center font-inria-serif text-balance text-xl md:text-2xl">Sometimes, it’s enough to know someone is there.</p>
        </li>
      </ol>
    </div>
  );
}
