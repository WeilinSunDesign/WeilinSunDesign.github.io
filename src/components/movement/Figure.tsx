import { useEffect, useRef } from "react";

type Section = [x: number, y: number, radius: number];

// A gesture built from tapered volumes. Units are relative to a 1000-unit stage.
const form: Section[][] = [
  [
    [-39, 423, 2],
    [-39, 406, 49],
    [-27, 361, 62],
    [-13, 324, 58],
    [8, 271, 72],
    [32, 224, 92],
    [47, 189, 71],
    [61, 169, 21],
  ],
  [
    [63, 195, 28],
    [77, 148, 22],
    [86, 124, 24],
  ],
  [
    [84, 144, 22],
    [89, 126, 42],
    [87, 91, 52],
    [85, 66, 41],
    [82, 51, 20],
    [82, 46, 3],
  ],
  [
    [104, 146, 11],
    [114, 127, 16],
    [126, 111, 10],
    [140, 105, 2],
  ],
  [
    [86, 212, 32],
    [137, 187, 26],
    [196, 147, 18],
    [252, 111, 16],
    [303, 66, 10],
    [326, 49, 14],
    [354, 21, 2],
  ],
  [
    [-20, 208, 32],
    [-71, 242, 23],
    [-144, 275, 17],
    [-204, 294, 15],
    [-279, 305, 10],
    [-300, 315, 13],
    [-335, 322, 2],
  ],
  [
    [-58, 392, 51],
    [-111, 437, 45],
    [-171, 487, 25],
    [-227, 512, 26],
    [-307, 555, 12],
    [-330, 583, 14],
    [-356, 611, 2],
  ],
  [
    [-7, 399, 46],
    [15, 468, 38],
    [41, 546, 23],
    [48, 601, 26],
    [49, 672, 17],
    [51, 717, 12],
    [60, 746, 15],
    [90, 777, 2],
  ],
];

function buildFigure() {
  let seed = 143;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const points: { x: number; y: number; z: number; r: number; fade: number; hue: number; trail: number }[] =
    [];
  for (const path of form) {
    for (let j = 1; j < path.length; j++) {
      const [x, y, r] = path[j - 1],
        [endX, endY, endR] = path[j];
      const dx = endX - x,
        dy = endY - y;
      const len = Math.hypot(dx, dy);
      for (let i = 0; i < len * (r + endR) * 0.117; i++) {
        const t = random(),
          a = random() * Math.PI * 2;
        const radius = (r + (endR - r) * t) * (0.65 + 0.35 * Math.sqrt(random()));
        const side = Math.cos(a) * radius,
          z = Math.sin(a) * radius;
        const trail = random() < 0.42 ? random() ** 2 : 0;
        const haze = random() < 0.14 ? random() * 40 : 3;
        points.push({
          x: x + t * dx + (dy * side) / len + (random() - 0.5) * haze,
          y: y + t * dy - (dx * side) / len + (random() - 0.5) * haze,
          z,
          r: 0.35 + random() ** 4 * 2.45,
          fade: (0.25 + 0.75 * random()) * (haze > 4 ? 0.45 : 1),
          hue: random(),
          trail,
        });
      }
    }
  }
  return { points, random };
}

export default function Figure() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const { points, random } = buildFigure();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const dust = Array.from({ length: 1300 }, () => ({
      x: random() * 1640 - 1100,
      y: random() * 1120 - 160,
      radius: random() ** 10 * 6 + 0.45,
      phase: random() * 6.28,
    }));
    const palette = ["#ff8079", "#ffb478", "#ff78b4", "#ffd0af", "#ffb4b4"];
    const sparks: { x: number; y: number; born: number; size: number }[] = [];
    let width = 0,
      height = 0,
      scale = 0,
      ox = 0,
      oy = 0;
    let raf = 0,
      visible = false,
      previous = 0;

    function paint(time: number) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#090708";
      ctx.fillRect(0, 0, width, height);
      ctx.setTransform(scale, 0, 0, scale, ox, oy);
      ctx.globalCompositeOperation = "lighter";
      const wave = Math.sin(time * 0.68);
      function glow(x: number, y: number, r: number, colour: string) {
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
        gradient.addColorStop(0, colour);
        gradient.addColorStop(1, "rgba(50,0,0,0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
      glow(0, 303, 517, "rgba(127,33,25,.25)");
      glow(-206, 427, 420, "rgba(104,12,50,.17)");
      for (const d of dust) {
        const v = Math.sin(time * 0.42 + d.phase);
        ctx.globalAlpha = (0.08 + 0.085 * (1 + v)) * (d.radius > 3 ? 0.65 : 1);
        ctx.fillStyle = palette[Math.floor(d.phase) % 5];
        ctx.beginPath();
        ctx.arc(d.x + v * 12, d.y + 16 * Math.cos(time * 0.42 + d.phase), d.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      // Sweep older particles away from the gesture along a time-dependent flow.
      for (const p of points) {
        const age = p.trail,
          distance = age * (445 + 110 * Math.sin(p.y * 0.011 + time * 0.37));
        const arm = Math.max(0, Math.abs(p.x) - 94);
        const reach = Math.sin(time * 0.8 - p.x * 0.002) * arm;
        const x = p.x - distance + p.z * wave * 0.14 + reach * 0.05;
        const y =
          p.y + reach * 0.22 + wave * 5 + age * (p.z * 2.7 + 67 * Math.sin(0.009 * x + time * 0.65) + 25);
        ctx.globalAlpha = p.fade * (age ? 0.67 * (1 - age * 0.93) : 0.58 + p.z * 0.004);
        ctx.fillStyle = palette[Math.floor(p.hue * 5)];
        const r = p.r * (1 + age * 0.45);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i],
          age = (performance.now() - s.born) / 1000;
        if (age > 1.4) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = (1 - age / 1.4) * 0.58;
        ctx.fillStyle = palette[i % 5];
        ctx.beginPath();
        ctx.arc(s.x, s.y + age * age * 80, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    function animate(now: number) {
      raf = 0;
      if (!visible) return;
      if (now - previous > 32) {
        previous = now;
        paint(reduced.matches ? 0 : now / 1000);
      }
      if (!reduced.matches || sparks.length) raf = requestAnimationFrame(animate);
    }
    function refresh() {
      if (!raf && visible) raf = requestAnimationFrame(animate);
    }
    function resize() {
      const ratio = Math.min(2, devicePixelRatio || 1, 2000 / canvas.clientWidth);
      width = canvas.width = Math.round(canvas.clientWidth * ratio);
      height = canvas.height = Math.round(canvas.clientHeight * ratio);
      const mobile = window.matchMedia("(max-aspect-ratio: 27/25)").matches;
      scale = mobile ? Math.min(width / 810, height / 1340) : Math.min(height / 990, width / 1280);
      ox = width * (mobile ? 0.53 : 0.707);
      oy = height * (mobile ? 0.354 : 0.51) - scale * 395;
      paint(0);
    }
    function interact(e: PointerEvent) {
      if (reduced.matches) return;
      const bounds = canvas.getBoundingClientRect();
      for (let i = 0; i < 3; i++)
        sparks.push({
          x: (((e.clientX - bounds.left) * width) / bounds.width - ox) / scale + random() * 22 - 11,
          y: (((e.clientY - bounds.top) * height) / bounds.height - oy) / scale + random() * 22 - 11,
          size: 1 + random() ** 2 * 10,
          born: performance.now(),
        });
      if (sparks.length > 160) sparks.splice(0, sparks.length - 160);
      refresh();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    const size = new ResizeObserver(resize);
    size.observe(canvas);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", interact);
    reduced.addEventListener("change", refresh);
    return () => {
      observer.disconnect();
      size.disconnect();
      canvas.removeEventListener("pointermove", interact);
      reduced.removeEventListener("change", refresh);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="mv-figure" />;
}
