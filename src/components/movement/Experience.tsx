import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  Camera,
  Check,
  Download,
  Expand,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  angle,
  defaults,
  emit,
  fall,
  front,
  gesture,
  paint,
  seconds,
  videoSampler,
  type Input,
  type Mode,
  type Particle,
  type Point,
  type Settings,
  type View,
} from "./trace";

const modes: Mode[] = ["Presence", "Memory", "Beyond"];
const inputs: Input[] = ["Demo", "Draw", "Camera"];
const parameters: [keyof Settings, string, number, number, number][] = [
  ["size", "Particle size", 0.25, 2, 0.05],
  ["density", "Density", 0.25, 2, 0.05],
  ["gravity", "Gravity", 0, 0.6, 0.01],
  ["bounce", "Bounce", 0, 1, 0.05],
  ["lifetime", "Lifetime (s)", 1, 10, 0.5],
  ["sensitivity", "Camera sensitivity", 0, 1, 0.05],
];
type Phase = "live" | "recording" | "result" | "replay";
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function session() {
  return {
    phase: "live" as Phase,
    input: "Demo" as Input,
    mode: "Presence" as Mode,
    time: 0,
    paused: false,
    light: false,
    points: [] as Particle[],
    view: { ...angle },
    settings: { ...defaults },
    spinning: false,
    sample: null as ReturnType<typeof videoSampler> | null,
    pointer: null as Point | null,
    drag: null as Point | null,
    lastInput: 0,
    lastDraw: 0,
    request: 0,
    stream: null as MediaStream | null,
    dirty: true,
    credit: 0,
  };
}
type Session = ReturnType<typeof session>;

function stopCamera(s: Session) {
  ++s.request;
  s.sample = null;
  s.stream?.getTracks().forEach((t) => t.stop());
  s.stream = null;
}

function add(s: Session, input: Point[]) {
  if (!input.length) return;
  // Resample the gesture to control particle density independently of the frame rate.
  const count = input.length * s.settings.density + s.credit;
  s.credit = count % 1;
  for (let i = 0; i < Math.floor(count); i++) {
    const point = input[Math.floor(((i + Math.random()) * input.length) / Math.floor(count))];
    s.points.push(emit(point, s.time));
  }
}

function advance(s: Session) {
  s.time += 1 / 60;
  if (s.input !== "Draw" && s.time - s.lastInput >= 1 / 15 - 0.00001) {
    s.lastInput = s.time;
    add(s, s.input === "Camera" ? (s.sample?.(s.settings.sensitivity) ?? []) : gesture(s.time));
  }
  while (s.points.length && s.points[0].time < s.time - seconds) s.points.shift();
  for (let i = s.points.length - 1; i >= 0 && s.points[i].time > s.time - s.settings.lifetime; i--)
    fall(s.points[i], s.settings);
}

function clear(s: Session) {
  s.time = s.lastInput = s.credit = 0;
  s.lastDraw = -1;
  s.points = [];
  s.pointer = null;
  s.drag = null;
  s.phase = "live";
  s.spinning = false;
  s.view = { ...angle };
  s.paused = false;
  s.dirty = true;
}

export default function Experience() {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [s] = useState(session);
  const [, update] = useState(0);
  const sync = () => {
    s.dirty = true;
    update((n) => n + 1);
  };
  const [tools, setTools] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [clock, setClock] = useState(0);
  const finished = s.phase === "result" || s.phase === "replay";
  const recording = s.phase === "recording";

  function source(next: Input) {
    stopCamera(s);
    setPending(false);
    setNotice("");
    setClock(0);
    clear(s);
    s.input = next;
    sync();
  }

  async function camera() {
    source("Camera");
    const token = s.request;
    setPending(true);
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error();
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: "user", width: { ideal: 640 } },
      });
      if (s.request !== token) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      s.stream = stream;
      const video = document.createElement("video");
      video.playsInline = true;
      video.muted = true;
      video.srcObject = stream;
      stream.getVideoTracks()[0].onended = () => {
        if (token === s.request) {
          source("Draw");
          setNotice("Camera disconnected. Draw on the canvas instead.");
        }
      };
      await video.play();
      if (s.request !== token) return;
      s.sample = videoSampler(video);
      setPending(false);
    } catch {
      if (token !== s.request) return;
      source("Draw");
      setNotice("Camera unavailable. Draw here with a finger or mouse, or choose Demo.");
    }
  }

  useEffect(() => {
    const node = canvas.current!;
    const pane = frame.current!;
    let raf = 0,
      last = 0,
      remainder = 0,
      visible = false;
    if (reduced() && !s.time) {
      for (let i = 0; i < 108; i++) advance(s);
      s.paused = true;
    }
    function draw() {
      paint(node, s.points, s.time, s.mode, s.settings, s.view, s.light, s.phase !== "live");
      s.dirty = false;
    }
    function tick(now: number) {
      if (!visible) return;
      const dt = last ? Math.max(0, (now - last) / 1000) : 0;
      last = now;
      if (!s.paused && (s.phase === "live" || s.phase === "recording")) {
        remainder += Math.min(dt, 0.25);
        while (remainder >= 1 / 60 && (s.phase === "live" || s.time < seconds)) {
          advance(s);
          remainder -= 1 / 60;
        }
        if (s.phase === "recording") {
          if (s.time >= seconds) {
            remainder = 0;
            stopCamera(s);
            if (!s.points.length) {
              clear(s);
              s.input = "Draw";
              setNotice("No motion detected. Draw on the canvas and try again.");
            } else {
              s.phase = "result";
              s.mode = "Beyond";
              s.time = seconds;
              s.view = { ...angle };
              s.spinning = !reduced();
            }
            sync();
          }
          setClock(Math.min(seconds, Math.floor(s.time * 10) / 10));
        }
        s.dirty = true;
      } else if (s.phase === "replay") {
        s.time = Math.min(seconds, s.time + dt);
        setClock(s.time);
        if (s.time >= seconds) {
          s.phase = "result";
          sync();
        }
        s.dirty = true;
      }
      if (s.spinning) {
        s.view.yaw += dt * 0.23;
        s.dirty = true;
      }
      if (s.dirty) draw();
      raf = requestAnimationFrame(tick);
    }
    function suspend() {
      // Revoke capture even if a permission prompt is still open.
      if (s.input === "Camera" && (s.phase === "live" || s.phase === "recording")) {
        source("Draw");
        setNotice("Camera stopped while the work was out of view.");
      }
    }
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        last = 0;
        raf = requestAnimationFrame(tick);
      } else suspend();
    });
    const size = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio || 1, 2, 2000 / Math.max(1, node.clientWidth));
      node.width = Math.round(node.clientWidth * ratio);
      node.height = Math.round(node.clientHeight * ratio);
      s.dirty = true;
    });
    size.observe(node);
    watch.observe(pane);
    const hidden = () => {
      if (document.hidden) {
        last = 0;
        suspend();
      }
    };
    document.addEventListener("visibilitychange", hidden);
    return () => {
      stopCamera(s);
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", hidden);
      watch.disconnect();
      size.disconnect();
    };
  }, [s]);

  useEffect(() => {
    if (!expanded) return;
    const exit = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") setExpanded(false);
      if (ev.key !== "Tab") return;
      const focusable = frame.current!.querySelectorAll<HTMLElement>("button:enabled,canvas,input");
      const first = focusable[0],
        last = focusable[focusable.length - 1];
      if (ev.shiftKey && document.activeElement === first) {
        ev.preventDefault();
        last.focus();
      }
      if (!ev.shiftKey && document.activeElement === last) {
        ev.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", exit);
    return () => document.removeEventListener("keydown", exit);
  }, [expanded]);

  function start() {
    setNotice("");
    setTools(false);
    setClock(0);
    clear(s);
    s.phase = "recording";
    sync();
  }
  function seek(value: number) {
    s.phase = "result";
    s.time = value;
    setClock(value);
    sync();
  }
  function rotate(dx: number, dy: number) {
    s.spinning = false;
    s.view.yaw += dx;
    s.view.pitch = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, s.view.pitch + dy));
    sync();
  }
  function pointer(e: PointerEvent<HTMLCanvasElement>) {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width,
      y = (e.clientY - top) / height;
    if (e.type === "pointerdown") {
      e.currentTarget.setPointerCapture(e.pointerId);
      if (canRotate) {
        s.drag = { x, y };
        s.spinning = false;
        sync();
        return;
      }
    }
    if (s.drag) {
      rotate((x - s.drag.x) * 4, (y - s.drag.y) * 3);
      s.drag = { x, y };
      return;
    }
    if (s.input !== "Draw" || finished || s.paused || x < 0 || x > 1 || y < 0 || y > 1) return;
    if (e.type === "pointermove" && s.time - s.lastDraw < 1 / 60 - 0.0001) return;
    const prev = s.pointer ?? { x, y };
    const count = Math.min(5, 1 + Math.floor(Math.hypot(x - prev.x, y - prev.y) * 42));
    add(
      s,
      Array.from({ length: count }, (_, i) => ({
        x: prev.x + ((x - prev.x) * (i + 1)) / count,
        y: prev.y + ((y - prev.y) * (i + 1)) / count,
      })),
    );
    s.pointer = { x, y };
    s.lastDraw = s.time;
    s.dirty = true;
  }
  function save() {
    const node = canvas.current!;
    paint(node, s.points, s.time, s.mode, s.settings, s.view, s.light, finished || recording);
    const link = document.createElement("a");
    link.download = "Movement-" + s.mode + ".png";
    link.href = node.toDataURL("image/png");
    link.click();
  }
  const show3d = s.mode === "Beyond";
  const canRotate = show3d && (finished || s.input !== "Draw");
  const hint = finished
    ? "Drag to rotate your trace"
    : pending
      ? "Waiting for camera access…"
      : s.input === "Draw"
        ? "Draw across the canvas"
        : s.input === "Camera"
          ? "Move in front of the camera"
          : "Choreographed demonstration";
  return (
    <div
      ref={frame}
      className={"mv-player" + (expanded ? " mv-expanded" : "") + (s.light ? " mv-light" : "")}
    >
      <div className="mv-bar">
        {!finished ? (
          <div className="mv-tabs" role="group" aria-label="Time perspective">
            {modes.map((m) => (
              <button
                key={m}
                aria-pressed={s.mode === m}
                onClick={() => {
                  s.mode = m;
                  s.view = { ...angle };
                  s.spinning = false;
                  sync();
                }}
              >
                {m}
              </button>
            ))}
          </div>
        ) : (
          <span className="mv-result-title">Beyond · Your trace</span>
        )}
        <div className="mv-actions">
          <button
            aria-label="Settings"
            title="Settings"
            aria-expanded={tools}
            onClick={() => setTools(!tools)}
          >
            <SlidersHorizontal />
          </button>
          <button aria-label="Save PNG" title="Save PNG" onClick={save}>
            <Download />
          </button>
          <button
            aria-label={expanded ? "Exit full screen" : "Full screen"}
            title="Toggle full screen"
            onClick={() => {
              setExpanded(!expanded);
              setTools(false);
            }}
          >
            {expanded ? <Minimize /> : <Expand />}
          </button>
        </div>
      </div>
      <div className="mv-scene">
        <canvas
          ref={canvas}
          tabIndex={0}
          className={canRotate ? "mv-orbit" : s.input === "Draw" ? "mv-draw" : ""}
          aria-label={
            show3d
              ? "Time sculpture. Rotate with the arrow keys."
              : "Particle canvas. Choose Draw and move the pointer to leave a trace."
          }
          onPointerDown={pointer}
          onPointerMove={pointer}
          onLostPointerCapture={() => {
            s.drag = null;
            s.pointer = null;
          }}
          onPointerLeave={() => {
            s.pointer = null;
          }}
          onKeyDown={(e) => {
            if (!show3d || !e.key.startsWith("Arrow")) return;
            e.preventDefault();
            rotate(
              e.key === "ArrowLeft" ? -0.16 : e.key === "ArrowRight" ? 0.16 : 0,
              e.key === "ArrowUp" ? -0.16 : e.key === "ArrowDown" ? 0.16 : 0,
            );
          }}
        />
        <div className="mv-hint">{hint}</div>
        {show3d && (
          <div className="mv-views">
            {(["Front", "Side", "Orbit"] as const).map((label) => (
              <button
                key={label}
                onClick={() => {
                  s.spinning = label === "Orbit" && !s.spinning;
                  if (label !== "Orbit") s.view = { ...front, yaw: label === "Side" ? -Math.PI / 2 : 0 };
                  sync();
                }}
              >
                {label === "Orbit" && s.spinning ? "Stop orbit" : label}
              </button>
            ))}
          </div>
        )}
        {tools && (
          <div className="mv-tools">
            <div className="flex justify-between items-center">
              Parameters
              <button aria-label="Close settings" onClick={() => setTools(false)}>
                <X />
              </button>
            </div>
            {parameters.map(([key, title, min, max, step]) => (
              <label key={key} className="grid grid-cols-[1fr_auto] gap-1">
                {title}
                <span>{s.settings[key]}</span>
                <input
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={s.settings[key]}
                  aria-label={title}
                  onChange={(e) => {
                    s.settings[key] = e.currentTarget.valueAsNumber;
                    sync();
                  }}
                />
              </label>
            ))}
            <button
              aria-pressed={s.light}
              onClick={() => {
                s.light = !s.light;
                sync();
              }}
            >
              {s.light ? <Check /> : null} White background
            </button>
            <button
              onClick={() => {
                s.light = false;
                s.settings = { ...defaults };
                s.view = { ...angle };
                sync();
              }}
            >
              <RotateCcw /> Reset settings
            </button>
          </div>
        )}
      </div>
      <div className="mv-bar mv-bottom">
        {finished ? (
          <>
            <button
              onClick={() => {
                if (s.phase === "replay") seek(s.time);
                else {
                  if (s.time === seconds) s.time = 0;
                  s.phase = "replay";
                  sync();
                }
              }}
            >
              {s.phase === "replay" ? (
                <>
                  <Pause />
                  Pause
                </>
              ) : (
                <>
                  <Play />
                  Replay
                </>
              )}
            </button>
            <input
              type="range"
              aria-label="Replay time"
              min="0"
              max={seconds}
              step=".01"
              value={clock}
              onChange={(e) => seek(e.currentTarget.valueAsNumber)}
            />
            <span>{clock.toFixed(1)}s</span>
            <button className="mv-primary" onClick={() => source(s.input === "Camera" ? "Draw" : s.input)}>
              New trace
            </button>
          </>
        ) : recording ? (
          <>
            <span className="mv-timer">{(seconds - clock).toFixed(1)}s left</span>
            <progress aria-label="Capture progress" max={seconds} value={clock} />
            <button
              onClick={() => {
                clear(s);
                sync();
              }}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <div className="mv-inputs" role="group" aria-label="Motion input">
              {inputs.map((i) => (
                <button
                  key={i}
                  aria-pressed={i === s.input}
                  onClick={() =>
                    i === "Camera" && s.input !== "Camera" ? camera() : source(i === "Camera" ? "Draw" : i)
                  }
                >
                  {i === "Camera" && <Camera />}
                  {i === "Camera" && s.input === "Camera" ? "Stop camera" : i}
                </button>
              ))}
            </div>
            <div className="mv-actions">
              <button
                aria-label={s.paused ? "Play" : "Pause"}
                onClick={() => {
                  s.paused = !s.paused;
                  sync();
                }}
              >
                {s.paused ? <Play /> : <Pause />}
              </button>
              <button
                aria-label="Clear traces"
                title="Clear traces"
                onClick={() => {
                  clear(s);
                  setNotice("");
                  sync();
                }}
              >
                <RotateCcw />
              </button>
              <button className="mv-primary" disabled={pending} onClick={start}>
                <i />
                Capture 15s
              </button>
            </div>
          </>
        )}
      </div>
      {finished && (
        <p className="mv-ending">You have already left this space. Yet something of you remains.</p>
      )}
      {notice && (
        <div className="mv-notice" role="status">
          {notice}
          <button aria-label="Dismiss message" onClick={() => setNotice("")}>
            <X />
          </button>
        </div>
      )}
    </div>
  );
}
