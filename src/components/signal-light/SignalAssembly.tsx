import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Box, Layers, Minus, Plus, RotateCcw } from "lucide-react";
import { useStage } from "./useStage";
import "./assembly.css";

import { partNames as names } from "./parts";
const number = (i: number) => String(i + 1).padStart(2, "0");

export default function SignalAssembly() {
  const [spread, setSpread] = useState(1);
  const [part, setPart] = useState<number | null>(null);
  const { canvas, stage, status } = useStage({ spread, part }, setPart);
  const raf = useRef(0);
  const ready = status === "ready";
  const fallback = status === "fallback";
  const assembled = spread === 0;
  const ActionIcon = assembled ? Layers : Box;
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  function transition() {
    cancelAnimationFrame(raf.current);
    const from = spread, to = assembled ? 1 : 0;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSpread(to);
      return;
    }
    const start = performance.now();
    const move = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / 950));
      setSpread(from + (to - from) * t * t * (3 - 2*t));
      if (t < 1) raf.current = requestAnimationFrame(move);
    };
    raf.current = requestAnimationFrame(move);
  }

  return (
    <div className="ac-grid ac-divider ac-assembly font-futura-medium" id="signal-assembly">
      <div>
        <h3 className="type-eyebrow mb-4">{fallback ? "Exploded view" : "3D exploded view"}</h3>
        {fallback ? <p className="type-body">Interactive inspection requires WebGL 2. This drawing shows the original seven-part concept.</p> : <>
          <p className="type-body-key">Drag to rotate the lamp. Select a part to inspect it on its own.</p>
          <ol className="ac-part-list hidden @2xl:block">
            {names.map((name, i) => (
              <li key={name}>
                <button type="button" disabled={!ready} aria-pressed={part === i}
                  onClick={() => setPart(part === i ? null : i)}>
                  <span>{number(i)}</span>{name}<ArrowUpRight size={15} aria-hidden />
                </button>
              </li>
            ))}
          </ol>
          <select aria-label="Inspect a part" value={part ?? ""} disabled={!ready}
            className="mt-4 block w-full border-b border-black/20 bg-transparent py-2 text-sm @2xl:hidden"
            onChange={e => setPart(e.target.value === "" ? null : Number(e.target.value))}>
            <option value="">All parts</option>
            {names.map((name, i) => <option value={i} key={name}>{number(i)} — {name}</option>)}
          </select>
        </>}
        <p className="type-body-sm mt-5">Moon Cradle · A refinement of my original lamp. The magnetic drive and charging dock are design proposals, pending prototype testing.</p>
      </div>
      <div className="@2xl:col-span-3 min-w-0 text-[#083759]">
        {fallback ? <img src="/future-lab/exploded.webp" alt="Original exploded drawing of Signal Light" className="w-full" /> :
          <div className="ac-inspector">
            <canvas ref={canvas} className="block size-full cursor-grab active:cursor-grabbing"
              tabIndex={0} aria-label="Signal Light 3D model. Use the arrow keys to rotate, plus and minus to zoom, and Home to reset the view." />
            {names.map((name, i) =>
              <button type="button" className="ac-pin" key={name} data-part={i} hidden
                aria-label={"Inspect " + name} title={name} onClick={() => setPart(i)}>
                <span>{number(i)}</span>
              </button>
            )}
            {ready ? <>
              <div className="ac-orbit-tools">
                <button type="button" onClick={() => stage.current?.zoom(1.25)} aria-label="Zoom in" title="Zoom in"><Plus size={18} /></button>
                <button type="button" onClick={() => stage.current?.zoom(.8)} aria-label="Zoom out" title="Zoom out"><Minus size={18} /></button>
                <button type="button" onClick={() => stage.current?.reset()} aria-label="Reset view" title="Reset view"><RotateCcw size={17} /></button>
              </div>
              {part !== null && <button type="button" className="ac-return" onClick={() => setPart(null)}>
                <ArrowLeft size={15} /> All parts
              </button>}
            </> : <span className="absolute inset-0 grid place-items-center text-sm">Loading 3D model…</span>}
          </div>}
        {!fallback && (part === null ?
          <div className="flex items-center gap-4 pt-4 text-sm sm:gap-6">
            <button type="button" className="flex h-11 w-29 shrink-0 items-center justify-center gap-2 rounded-full bg-[#083759] text-white hover:bg-[#15527b]"
              disabled={!ready} onClick={transition}>
              <ActionIcon size={16} />{assembled ? "Explode" : "Assemble"}
            </button>
            <input type="range" className="h-10 min-w-0 flex-1 cursor-pointer accent-[#083759]"
              aria-label="Part separation" aria-valuetext={Math.round(spread * 100) + "% exploded"}
              min="0" max="100" value={Math.round(spread * 100)}
              onChange={e => {
                cancelAnimationFrame(raf.current);
                setSpread(e.target.valueAsNumber / 100);
              }} />
            <span className="w-10 text-right tabular-nums">{Math.round(spread * 100)}%</span>
          </div>
          : <div className="mt-4 flex h-11 items-center justify-between gap-4 text-sm">
            <span aria-live="polite">{number(part)} — {names[part]}</span>
            <button type="button" className="h-full px-2" onClick={() => setPart((part + 1) % names.length)}>Next part →</button>
          </div>)}
      </div>
    </div>
  );
}
