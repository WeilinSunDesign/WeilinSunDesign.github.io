import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { labels, renderQuiet, rows } from "./signal-light/quiet";
import "./signal-light/quiet.css";
import Presence from "./signal-light/Presence";

const scenes = [
  ["home", "Home"],
  ["quiet", "Quiet"],
  ["inbox", "Tea"],
];

function Phone({ initial, visible, onGlow }: { initial: string; visible: boolean; onGlow: () => void }) {
  const [screen, setScreen] = useState(initial);
  const viewport = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = host.current!;
    const observer = new ResizeObserver(([entry]) => {
      node.style.transform = "scale(" + entry.contentRect.width / 390 + ")";
    });
    observer.observe(viewport.current!);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const node = host.current!;
    renderQuiet(node, screen, (next: string) => {
      if (next !== screen) {
        node.focus({ preventScroll: true });
        setScreen(next);
        if (next === "vGlow") onGlow();
      }
    });
  }, [screen, onGlow]);

  return (
    <div className="quiet-phone" data-visible={visible}>
      <div ref={viewport} className="quiet-viewport">
        <div ref={host} className="quiet-screen" tabIndex={-1} role="group" aria-label={labels[screen]} />
      </div>
      <div className="mt-4 flex items-center gap-2 border-b border-[#344e48]/25">
        <select aria-label={"Explore screens from " + labels[initial]} className="h-11 min-w-0 flex-1 cursor-pointer bg-transparent text-sm"
          value={screen} onChange={event => setScreen(event.target.value)}>
          {rows.map(([title, , , ids]) => (
            <optgroup key={String(title)} label={String(title)}>
              {(ids as string[]).map(id => <option key={id} value={id}>{labels[id]}</option>)}
            </optgroup>
          ))}
        </select>
        <button type="button" onClick={() => setScreen(initial)} aria-label={"Reset to " + labels[initial]}
          className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/60">
          <RotateCcw size={16} />
        </button>
      </div>
    </div>
  );
}

export default function SignalInterface() {
  const [active, setActive] = useState("home");
  const glow = useRef<() => void>(null);
  const onGlow = useCallback(() => glow.current?.(), []);
  return (
    <>
    <div className="quiet-prototype font-futura-medium">
      <div className="quiet-tabs" role="group" aria-label="Starting scenes">
        {scenes.map(([id, label]) => (
          <button type="button" key={id} aria-pressed={id === active} onClick={() => setActive(id)}>{label}</button>
        ))}
      </div>
      <div className="quiet-grid">
        {scenes.map(([id]) => <Phone key={id} initial={id} visible={id === active} onGlow={onGlow} />)}
      </div>
    </div>
    <Presence trigger={glow} />
    </>
  );
}
