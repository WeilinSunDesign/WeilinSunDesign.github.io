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
  seconds,
  videoSampler,
  type Input,
  type Mode,
  type Particle,
  type Point,
  type Settings,
  type View,
} from "./trace";
import { paint } from "./paint";

const modes: Mode[] = ["Presence", "Memory", "Beyond"];
const inputs: Input[] = ["Demo", "Draw", "Camera"];
const parameters: [keyof Settings, string, number, number, number][] = [
  ["size", "Circle size", 0.25, 2, 0.05],
  ["opacity", "Opacity", 0.1, 1, 0.05],
  ["density", "Density", 0.25, 2, 0.05],
  ["pace", "Fall speed", 0.1, 1, 0.01],
  ["bounce", "Bounce", 0, 1, 0.01],
  ["lifetime", "Lifetime (s)", 1, seconds, 0.5],
  ["sensitivity", "Camera sensitivity", 0, 1, 0.05],
];
type Phase = "live" | "recording" | "result" | "replay";
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function session() {
  return {
    phase: "live" as Phase,
    input: "Demo" as Input,
    mode: "Presence" as Mode,
    lastPlane: "Presence" as Mode,
    aspect: 1.75,
    time: 0,
    duration: seconds,
    unfold: 1,
    paused: false,
    light: true,
    points: [] as Particle[],
    view: { ...angle },
    settings: { ...defaults },
    spinning: false,
    destination: null as View | null,
    hasMarks: false,
    sample: null as ReturnType<typeof videoSampler> | null,
    pointer: null as Point | null,
    keyPoint: null as Point | null,
    drag: null as Point | null,
    touches: new Map<number, Point>(),
    pinch: 0,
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
  // A pause at the end of a drawing shouldn't erase a take before the visitor keeps it.
  if (s.phase === "live") {
    while (s.points.length && s.points[0].time < s.time - seconds) s.points.shift();
  }
  // A single camera frame can contain many regions. Sample a few so each drop has room.
  const count = s.input === "Draw" ? input.length : Math.min(input.length, 1.2) * s.settings.density + s.credit;
  s.credit = count % 1;
  for (let i = 0; i < Math.floor(count); i++) {
    const point = input[Math.floor(((i + Math.random()) * input.length) / Math.floor(count))];
    s.points.push(emit(point, s.time));
  }
}

function advance(s: Session) {
  s.time += 1 / 60;
  if (s.phase === "recording") s.time = Math.min(s.time, seconds);
  if (s.input !== "Draw" && s.time - s.lastInput >= 1 / 15 - 0.00001) {
    s.lastInput = s.time;
    add(s, s.input === "Camera" ? (s.sample?.(s.settings.sensitivity) ?? []) : gesture(s.time));
  }
  for (let i = s.points.length - 1; i >= 0 && s.points[i].time > s.time - s.settings.lifetime; i--)
    fall(s.points[i], s.settings, s.aspect);
}

function clear(s: Session) {
  s.time = s.lastInput = s.credit = 0;
  s.lastDraw = -1;
  s.duration = seconds;
  s.unfold = 1;
  s.points = [];
  s.hasMarks = false;
  s.pointer = null;
  s.keyPoint = null;
  s.drag = null;
  s.touches.clear();
  s.pinch = 0;
  s.phase = "live";
  s.spinning = false;
  s.destination = null;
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
  const hasTrace = s.points.length > 0;
  const finished = s.phase === "result" || s.phase === "replay";
  const recording = s.phase === "recording";

  function source(next: Input) {
    if (s.phase === "result" || s.phase === "replay" || next === "Draw") s.mode = s.lastPlane;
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

  function keepTrace() {
    if (!s.points.length) return;
    // A freehand take starts at its first surviving mark. Timed takes also keep the opening silence.
    const free = s.phase === "live";
    const startAt = free ? s.points[0].time : 0;
    const endAt = free ? s.points[s.points.length - 1].time : s.time;
    s.duration = Math.max(0.1, Math.min(seconds, endAt - startAt));
    for (const point of s.points) point.time = Math.min(s.duration, point.time - startAt);
    stopCamera(s);
    s.phase = "result";
    s.time = s.duration;
    s.mode = "Beyond";
    s.view = { ...angle };
    s.destination = null;
    s.unfold = reduced() ? 1 : 0;
    s.spinning = !reduced();
    s.drag = s.pointer = null;
    s.touches.clear();
    s.pinch = 0;
    setClock(s.duration);
    setTools(false);
    setNotice("");
    sync();
  }

  useEffect(() => {
    const node = canvas.current!;
    const pane = frame.current!;
    let raf = 0,
      last = 0,
      remainder = 0,
      visible = false;
    s.aspect = node.clientWidth / Math.max(1, node.clientHeight);
    if (!s.time && s.input === "Demo") {
      // Open mid-gesture so a few circles are already rebounding.
      for (let i = 0; i < 348; i++) advance(s);
      s.paused = reduced();
    }
    function draw() {
      paint(node, s);
      s.dirty = false;
    }
    function tick(now: number) {
      if (!visible) return;
      const dt = last ? Math.max(0, (now - last) / 1000) : 0;
      last = now;
      if (!s.paused && (s.phase === "live" || s.phase === "recording")) {
        const lastPoint = s.points.at(-1);
        const fading = lastPoint && s.time - lastPoint.time < s.settings.lifetime;
        remainder += Math.min(dt, 0.25);
        while (remainder >= 1 / 60 && (s.phase === "live" || s.time < seconds)) {
          advance(s);
          remainder -= 1 / 60;
        }
        if (s.phase === "recording") {
          if (s.time >= seconds) {
            remainder = 0;
            if (!s.points.length) {
              stopCamera(s);
              clear(s);
              s.input = "Draw";
              setNotice("No motion detected. Draw on the canvas and try again.");
              sync();
            } else {
              keepTrace();
            }
          }
          setClock(Math.min(seconds, Math.floor(s.time * 10) / 10));
        }
        if (s.points.at(-1) !== lastPoint || (s.mode !== "Beyond" && (s.input === "Demo" || fading))) {
          s.dirty = true;
        }
      } else if (s.phase === "replay") {
        s.time = Math.min(s.duration, s.time + Math.min(dt, 0.1));
        setClock(s.time);
        if (s.time >= s.duration) {
          s.phase = "result";
          sync();
        }
        s.dirty = true;
      }
      if (s.destination) {
        const target = s.destination;
        const yaw = target.yaw - s.view.yaw;
        const turn = Math.atan2(Math.sin(yaw), Math.cos(yaw));
        const amount = 1 - Math.exp(-dt * 11);
        s.view.yaw += turn * amount;
        s.view.pitch += (target.pitch - s.view.pitch) * amount;
        s.view.zoom += (target.zoom - s.view.zoom) * amount;
        if (Math.abs(turn) + Math.abs(target.pitch - s.view.pitch) + Math.abs(target.zoom - s.view.zoom) < 0.002) {
          s.view = target;
          s.destination = null;
          sync();
        }
        s.dirty = true;
      } else if (s.unfold < 1 && !s.pointer) {
        s.unfold = Math.min(1, s.unfold + Math.min(dt, 0.08) / 0.85);
        s.dirty = true;
      } else if (s.spinning) {
        s.view.yaw += Math.min(dt, 0.08) * 0.14;
        s.dirty = true;
      }
      if (s.dirty) draw();
      const hasMarks = s.points.length > 0;
      if (hasMarks !== s.hasMarks) {
        s.hasMarks = hasMarks;
        sync();
      }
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
      s.aspect = node.clientWidth / Math.max(1, node.clientHeight);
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
      if (ev.key === "Escape") {
        if (tools) setTools(false);
        else setExpanded(false);
      }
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
  }, [expanded, tools]);

  // In full screen the work can play by itself. Keep capture and camera status visible.
  const immersive = expanded && !tools && !recording && !notice && (finished || s.input !== "Camera");
  useEffect(() => {
    if (!immersive) return;
    const pane = frame.current!;
    let timeout: number;
    const reveal = () => {
      delete pane.dataset.idle;
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => {
        if (!pane.querySelector("button:focus-visible, input:focus-visible")) pane.dataset.idle = "";
      }, 3200);
    };
    reveal();
    pane.addEventListener("pointermove", reveal);
    pane.addEventListener("pointerdown", reveal);
    pane.addEventListener("keydown", reveal);
    pane.addEventListener("focusin", reveal);
    return () => {
      window.clearTimeout(timeout);
      delete pane.dataset.idle;
      pane.removeEventListener("pointermove", reveal);
      pane.removeEventListener("pointerdown", reveal);
      pane.removeEventListener("keydown", reveal);
      pane.removeEventListener("focusin", reveal);
    };
  }, [immersive]);

  function start() {
    setNotice("");
    setTools(false);
    setClock(0);
    clear(s);
    s.phase = "recording";
    sync();
  }
  function seek(value: number) {
    s.unfold = 1;
    s.spinning = false;
    s.phase = "result";
    s.time = value;
    setClock(value);
    sync();
  }
  function rotate(dx: number, dy: number) {
    s.unfold = 1;
    s.spinning = false;
    s.destination = null;
    s.view.yaw += dx;
    s.view.pitch = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, s.view.pitch + dy));
    sync();
  }
  function mark(point: Point, previous = point) {
    const distance = Math.hypot((point.x - previous.x) * s.aspect, point.y - previous.y);
    const spacing = 0.048 * Math.min(1, s.aspect) / s.settings.density;
    const count = Math.min(32, Math.max(1, Math.round(distance / spacing)));
    add(s, Array.from({ length: count }, (_, index) => ({
      x: previous.x + (point.x - previous.x) * (index + 1) / count,
      y: previous.y + (point.y - previous.y) * (index + 1) / count,
    })));
    s.dirty = true;
  }
  function pointer(e: PointerEvent<HTMLCanvasElement>) {
    if ((!e.isPrimary && !canRotate) || (e.type === "pointerdown" && e.button !== 0)) return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width,
      y = (e.clientY - top) / height;
    if (e.type === "pointerdown") {
      if (s.input === "Demo" && s.phase === "live" && !canRotate) {
        if (e.pointerType === "touch" && !expanded) return;
        source("Draw");
      }
      e.currentTarget.setPointerCapture(e.pointerId);
      if (canRotate) {
        s.touches.set(e.pointerId, { x, y });
        s.drag = { x, y };
        s.spinning = false;
        s.destination = null;
      } else {
        s.pointer = null;
      }
    }
    if (canRotate && s.touches.has(e.pointerId)) {
      s.touches.set(e.pointerId, { x, y });
      if (s.touches.size >= 2) {
        const [a, b] = s.touches.values();
        const distance = Math.hypot((a.x - b.x) * width, (a.y - b.y) * height);
        if (s.pinch > 0) s.view.zoom = Math.max(0.5, Math.min(2.5, s.view.zoom * distance / s.pinch));
        s.pinch = distance;
        sync();
      } else if (s.drag) rotate((x - s.drag.x) * 4, (y - s.drag.y) * 3);
      s.drag = { x, y };
      return;
    }
    if (s.input !== "Draw" || finished || s.paused || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    if (s.mode === "Beyond") s.unfold = 0;
    if (x < 0 || x > 1 || y < 0 || y > 1) {
      s.pointer = null;
      return;
    }
    if (s.pointer && s.time - s.lastDraw < 0.18 &&
        Math.hypot((x - s.pointer.x) * s.aspect, y - s.pointer.y) < 0.035 * Math.min(1, s.aspect) / s.settings.density) return;
    mark({ x, y }, s.pointer ?? undefined);
    s.pointer = { x, y };
    s.keyPoint = { x, y };
    s.lastDraw = s.time;
    s.dirty = true;
  }
  function save() {
    const node = canvas.current!;
    const image = document.createElement("canvas");
    const resolution = 2560 / Math.max(node.width, node.height);
    image.width = Math.round(node.width * resolution);
    image.height = Math.round(node.height * resolution);
    paint(image, s);
    const name = "Movement-" + s.mode + ".png";
    image.toBlob((file) => {
      if (!file) {
        setNotice("Couldn’t save this frame. Please try again.");
        return;
      }
      const link = document.createElement("a");
      const url = URL.createObjectURL(file);
      link.download = name;
      link.href = url;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }
  const show3d = s.mode === "Beyond";
  const canRotate = show3d && (finished || s.input !== "Draw");
  const hint = finished
    ? "Drag to turn · Pinch or press + / − to zoom"
    : pending
      ? "Waiting for camera access…"
      : s.input === "Draw"
        ? "Draw a line · Lift to leave a space"
        : s.input === "Camera"
          ? "Move in front of the camera"
          : show3d ? "Drag to turn the gesture" : recording ? "Recording the demo gesture" : "Touch the canvas to draw";
  return (
    <div
      ref={frame}
      role={expanded ? "dialog" : "region"}
      aria-modal={expanded || undefined}
      aria-label="MOVEMENT interactive artwork"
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
                  if (m !== "Beyond") s.lastPlane = m;
                  s.unfold = m === "Beyond" && !reduced() ? 0 : 1;
                  s.view = { ...angle };
                  s.destination = null;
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
          className={canRotate ? "mv-orbit" : s.input === "Draw" ? "mv-draw" : s.input === "Demo" && !recording ? "mv-demo" : ""}
          aria-label={
            canRotate
              ? "Time sculpture. Rotate with the arrow keys and zoom with the plus or minus keys."
              : "Gesture canvas. Drag to draw, or use the arrow keys in Draw. Press Enter to keep a trace."
          }
          onPointerDown={pointer}
          onPointerMove={pointer}
          onPointerUp={(e) => {
            if (e.pointerType !== "touch" || s.input !== "Demo" || s.phase !== "live" || canRotate || expanded) return;
            const bounds = e.currentTarget.getBoundingClientRect();
            source("Draw");
            mark({ x: (e.clientX - bounds.left) / bounds.width, y: (e.clientY - bounds.top) / bounds.height });
          }}
          onLostPointerCapture={(e) => {
            s.touches.delete(e.pointerId);
            s.drag = s.touches.values().next().value ?? null;
            s.pinch = 0;
            s.pointer = null;
            if (reduced()) s.unfold = 1;
          }}
          onPointerLeave={() => {
            s.pointer = null;
          }}
          onKeyDown={(e) => {
            if (canRotate && ["+", "=", "-"].includes(e.key)) {
              e.preventDefault();
              s.destination = null;
              s.view.zoom = Math.max(0.5, Math.min(2.5, s.view.zoom * (e.key === "-" ? 1 / 1.15 : 1.15)));
              sync();
              return;
            }
            if (e.key === "Enter" && !finished && s.points.length && (recording || s.input !== "Demo")) {
              e.preventDefault();
              keepTrace();
              return;
            }
            if (!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)) return;
            e.preventDefault();
            const dx = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
            const dy = e.key === "ArrowUp" ? -1 : e.key === "ArrowDown" ? 1 : 0;
            if (canRotate) return rotate(dx * 0.16, dy * 0.16);
            if (s.input === "Demo" && !recording) source("Draw");
            if (s.input !== "Draw" || s.paused) return;
            const from = s.keyPoint ?? { x: 0.5, y: 0.5 };
            const to = {x: Math.max(0, Math.min(1, from.x + dx * 0.02)), y: Math.max(0, Math.min(1, from.y + dy * 0.02))};
            mark(to, from);
            s.keyPoint = to;
          }}
        />
        <div className={"mv-hint" + (s.input === "Draw" && hasTrace && !finished ? " mv-hint-quiet" : "")}>{hint}</div>
        {show3d && (
          <div className="mv-views">
            {(["Front", "Side", "Orbit"] as const).map((label) => (
              <button
                key={label}
                aria-pressed={label === "Orbit" ? s.spinning :
                  !s.spinning && s.view.pitch === 0 && s.view.yaw === (label === "Side" ? -Math.PI / 2 : 0)}
                onClick={() => {
                  s.unfold = 1;
                  s.spinning = label === "Orbit" && !s.spinning;
                  s.destination = null;
                  if (label !== "Orbit") {
                    const target = { ...front, yaw: label === "Side" ? -Math.PI / 2 : 0 };
                    if (reduced()) s.view = target;
                    else s.destination = target;
                  }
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
            {parameters.filter(([key]) => {
              if (key === "sensitivity") return !finished && s.input === "Camera";
              if (key === "pace" || key === "bounce") return s.mode === "Presence";
              if (key === "lifetime") return !show3d;
              if (key === "density") return !finished;
              return true;
            }).map(([key, title, min, max, step]) => (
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
              aria-pressed={!s.light}
              onClick={() => {
                s.light = !s.light;
                sync();
              }}
            >
              {!s.light ? <Check /> : null} Dark background
            </button>
            <button
              onClick={() => {
                s.light = true;
                s.settings = { ...defaults };
                s.view = { ...angle };
                s.destination = null;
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
                  if (s.time >= s.duration) s.time = 0;
                  s.unfold = 1;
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
              max={s.duration}
              step="any"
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
            <button className="mv-keep" disabled={!hasTrace} onClick={keepTrace}>Finish</button>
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
                  onClick={() => {
                    if (i === "Camera") return s.input === "Camera" ? source("Draw") : camera();
                    if (i !== s.input) source(i);
                  }}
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
              {s.input !== "Demo" && hasTrace && (
                <button className="mv-keep" onClick={keepTrace}>Keep trace</button>
              )}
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
