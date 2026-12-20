import { projection, radius, type Mode, type Particle, type Settings, type View } from "./trace";

type Frame = {
  mode: Mode;
  phase: "live" | "recording" | "result" | "replay";
  points: Particle[];
  time: number;
  settings: Settings;
  view: View;
  light: boolean;
  duration: number;
  unfold: number;
};

const pigments = ["#fa858e", "#ffae80", "#f377a3", "#ffb2b2", "#ff957c", "#f599ab"];

// Vary the pigment within the circle and soften only its outer edge.
function makeCircle(colour: string) {
  const circle = document.createElement("canvas");
  circle.width = circle.height = 192;
  const ctx = circle.getContext("2d")!;
  const wash = ctx.createLinearGradient(40, 0, 145, 192);
  wash.addColorStop(0, colour + "ad");
  wash.addColorStop(0.6, colour + "e6");
  wash.addColorStop(1, colour);
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, 192, 192);
  const edge = ctx.createRadialGradient(96, 96, 0, 96, 96, 96);
  edge.addColorStop(0, "#fff");
  edge.addColorStop(0.91, "#fff");
  edge.addColorStop(0.96, "#fffe");
  edge.addColorStop(1, "#fff0");
  ctx.globalCompositeOperation = "destination-in";
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, 192, 192);
  return circle;
}

const circles = pigments.map(makeCircle);

export function paint(canvas: HTMLCanvasElement, frame: Frame) {
  const { points, mode, time, settings, view, duration, unfold } = frame;
  const { width, height } = canvas;
  if (!width || !height) return;
  const ctx = canvas.getContext("2d")!;
  ctx.save();
  ctx.fillStyle = frame.light ? "#fffefa" : "#100f12";
  ctx.fillRect(0, 0, width, height);

  const space = mode === "Beyond";
  const fixed = frame.phase !== "live";
  const end = fixed ? duration : (points.at(-1)?.time ?? time);
  const span = fixed ? duration : end - (points[0]?.time ?? 0);
  const project = projection(view, end, span);
  const scale = Math.min(width / 2.17, height / 1.65) * view.zoom;
  const mix = unfold * unfold * (3 - 2 * unfold);

  for (const p of points) {
    const age = time - p.time;
    if (age < 0) break;
    if (!space && age >= settings.lifetime) continue;
    let x = p.x * width;
    let y = p.y * height;
    let r = height * radius(p, settings.size, width / height);
    let alpha = settings.opacity * p.opacity;
    if (space) {
      const projected = project(p);
      x += (width / 2 + projected.x * scale - x) * mix;
      y += (height / 2 + projected.y * scale - y) * mix;
      const depth = Math.min(1, Math.max(0, 0.5 + projected.z * 0.55));
      r *= 1 + ((0.22 + depth * 0.24) * view.zoom - 1) * mix;
      alpha *= 0.36 + 0.64 * depth;
    } else {
      if (mode === "Presence") y = Math.min(height - r, y + p.offset * height);
      const fade = age / settings.lifetime;
      // Let the first bounce read clearly before the last traces dissolve into the paper.
      alpha *= 1 - fade * fade * (3 - 2 * fade);
      alpha *= 0.6 + 0.4 * Math.min(1, age / 0.16);
    }
    ctx.globalAlpha = alpha;
    ctx.drawImage(circles[p.pigment], x - r, y - r, r * 2, r * 2);
  }
  ctx.restore();
}
