import { lazy, Suspense, useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

import { useStage } from "./signal-light/useStage";

const Fallback = lazy(() => import("./signal-light/Fallback"));
const colours = {
  Happiness: "#f1b93c",
  Surprise: "#56b9f0",
  Sadness: "#a17ad8",
  Fear: "#6fcf97",
  Anger: "#eb5757",
  Disgust: "#ee83be",
};

type Mood = keyof typeof colours;

// A fictional day. The same sequence drives the scrubber and the light.
const sequence: [number, Mood][] = [
  [0, "Happiness"], [4, "Surprise"], [6, "Sadness"], [8, "Fear"],
  [9, "Surprise"], [12, "Happiness"], [15, "Anger"], [16, "Disgust"],
  [17, "Sadness"], [20, "Surprise"], [21, "Happiness"],
];
const day = 24 * 60;
const track = sequence.map(([start, mood], i) =>
  `${colours[mood]} ${start / 24 * 100}% ${(sequence[i + 1]?.[0] ?? 24) / 24 * 100}%`
).join(", ");

export default function SignalLightDemo() {
  const [minute, setMinute] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame: number;
    let last = performance.now();
    let elapsed = 0;
    const tick = (now: number) => {
      elapsed += now - last;
      last = now;
      const step = reduced ? 1000 : 1000 / 60;
      const steps = Math.floor(elapsed / step);
      if (steps > 0) {
        elapsed -= steps * step;
        setMinute(current => Math.min(day, current + steps * (reduced ? 60 : 1)));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  useEffect(() => {
    if (minute === day) setPlaying(false);
  }, [minute]);

  const mood = sequence.reduce<Mood>((current, [hour, name]) =>
    minute >= hour * 60 ? name : current, sequence[0][1]);
  const frame = { day: minute / day, colour: colours[mood] };
  const { canvas, status } = useStage(frame);
  const time = [Math.floor(minute / 60), minute % 60].map(n => String(n).padStart(2, "0")).join(":");
  const play = () => {
    if (minute === day) setMinute(0);
    setPlaying(!playing);
  };
  const restart = () => {
    setMinute(0);
    setPlaying(true);
  };

  return (
    <figure className="font-futura-medium text-[#083759]" aria-label="Signal Light interactive playback">
      <div className="relative aspect-[1.65] overflow-hidden bg-[#252528] sm:aspect-[2/1]">
        {status === "fallback"
          ? <Suspense fallback={null}><div className="absolute inset-0 grid items-center"><Fallback {...frame} /></div></Suspense>
          : <canvas ref={canvas} aria-hidden="true" className="block h-full w-full" />}
        {status === "waiting" && <span className="absolute inset-0 grid place-items-center text-sm text-white/70">Loading 3D model…</span>}
        <div className="absolute top-3 left-4 flex items-center gap-2 text-white sm:top-6 sm:left-7 sm:gap-3">
          <span className="text-[clamp(16px,2vw,26px)] tabular-nums leading-none">{time}</span>
          <span className="size-2 rounded-full" style={{ background: colours[mood] }} />
          <span className="text-xs sm:text-base">{mood}</span>
        </div>
        <span className="absolute bottom-3 right-4 text-[11px] tracking-wide text-white/85 sm:bottom-5 sm:right-7 sm:text-[13px]">
          Illustrative data
        </span>
      </div>
      <div className="flex items-center gap-3 pt-3 sm:gap-6 sm:pt-5">
        <div className="flex items-center gap-1">
          <button type="button" onClick={play} aria-label={playing ? "Pause" : minute === day ? "Replay" : "Play"}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-[#083759] text-white hover:bg-[#15527b] sm:w-26 sm:gap-2">
            {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
            <span className="hidden text-sm sm:inline">{playing ? "Pause" : minute === day ? "Replay" : "Play"}</span>
          </button>
          <button type="button" onClick={restart} aria-label="Replay from the start" title="Replay from the start"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-[#083759]/8">
            <RotateCcw size={18} />
          </button>
        </div>
        <div className="relative min-w-0 flex-1">
          <div className="relative flex h-11 items-center rounded focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#083759]">
            <div className="relative mx-2 h-2 w-full">
              <div className="absolute inset-0 rounded-full" style={{ background: `linear-gradient(to right, ${track})` }} />
              <div className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#083759] bg-white"
                style={{ left: `${minute / day * 100}%` }} />
            </div>
            <input type="range" min={0} max={day} value={minute} aria-label="Time of day" aria-valuetext={`${time}, ${mood}`}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              onChange={event => {
                setPlaying(false);
                setMinute(event.currentTarget.valueAsNumber);
              }} />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-1 bottom-[-6px] flex justify-between text-[11px] tabular-nums">
            {["00", "06", "12", "18", "24"].map(label => <span key={label}>{label}</span>)}
          </div>
        </div>
      </div>
      <figcaption className="mt-6 grid grid-cols-3 gap-y-2 text-[12px] sm:flex sm:flex-wrap sm:justify-between sm:gap-4 sm:text-sm">
        {Object.entries(colours).map(([name, colour]) => (
          <span className="inline-flex items-center gap-2" key={name}>
            <span className="size-2.5 rounded-full" style={{ background: colour }} />{name}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
