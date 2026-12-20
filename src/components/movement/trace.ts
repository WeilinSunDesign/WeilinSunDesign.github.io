export type Mode = "Presence" | "Memory" | "Beyond";
export type Input = "Demo" | "Draw" | "Camera";
export type Point = { x: number; y: number };
export type Particle = Point & {
  time: number;
  size: number;
  pigment: number;
  opacity: number;
  offset: number;
  speed: number;
};

export const seconds = 15;
export const defaults = { size: 1, density: 1, opacity: 0.45, pace: 0.43, bounce: 0.66, lifetime: 6.5, sensitivity: 0.55 };
export type Settings = typeof defaults;

export function emit(point: Point, time: number): Particle {
  return {
    ...point,
    time,
    size: 16 + 78 * Math.random() ** 1.55,
    pigment: Math.floor(Math.random() * 6),
    opacity: 0.34 + 0.66 * Math.random(),
    offset: 0,
    speed: 0,
  };
}

export function radius(p: Particle, size: number, aspect: number) {
  return p.size * size * Math.min(1, aspect) / 1200;
}

// Scale both halves of each bounce in time. Keep the clock used for fading independent.
export function fall(p: Particle, { pace, bounce, size }: Settings, aspect: number) {
  const dt = pace * (0.9 + p.opacity * 0.17) / 60;
  const floor = 1 - radius(p, size, aspect);
  p.speed += 1.2 * dt;
  p.offset += p.speed * dt;
  if (p.y + p.offset >= floor && p.speed > 0) {
    p.offset = floor - p.y;
    p.speed = p.speed < 0.035 ? 0 : -p.speed * bounce;
  }
}

// A choreographed gesture for visitors who prefer not to share camera access.
export function gesture(time: number): Point[] {
  const x = 0.5 + 0.225 * Math.sin(time * 0.83);
  const y = 0.4 + 0.064 * Math.cos(time * 1.66);
  const points = [
    { x, y: y - 0.18 },
    { x, y: y + 0.12 },
  ];
  for (const side of [-1, 1]) {
    const angle = 1.1 * Math.sin(time * 1.55 + side * 0.8) - 0.32;
    const step = side * Math.sin(time * 3.32);
    points.push(
      { x: x + side * (0.045 + 0.163 * Math.cos(angle)), y: y + 0.29 * Math.sin(angle) },
      { x: x + side * (0.045 + 0.092 * Math.cos(angle + 0.3)), y: y + 0.15 * Math.sin(angle + 0.3) },
      { x: x + 0.096 * step, y: 0.885 - Math.max(0, side * Math.cos(time * 3.32)) * 0.122 },
    );
  }
  return points;
}

// A local, mirrored motion detector. Only cell centroids leave this closure.
export function videoSampler(video: HTMLVideoElement) {
  const w = 80,
    h = 60;
  const buffer = document.createElement("canvas");
  buffer.width = w;
  buffer.height = h;
  const ctx = buffer.getContext("2d", { willReadFrequently: true })!;
  const previous = new Uint8Array(w * h);
  let warm = false;
  return (sensitivity: number) => {
    if (video.readyState < 2) return [];
    ctx.drawImage(video, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h).data;
    const cells = Array.from({ length: 80 }, () => ({ x: 0, y: 0, n: 0 }));
    for (let i = 0; i < previous.length; i++) {
      const light = (data[4 * i] + 2 * data[4 * i + 1] + data[4 * i + 2]) >> 2;
      if (warm && Math.abs(light - previous[i]) > 65 - 57 * sensitivity) {
        const x = i % w,
          y = Math.floor(i / w);
        const c = cells[Math.floor(y / 8) * 10 + Math.floor(x / 8)];
        c.x += x;
        c.y += y;
        c.n++;
      }
      previous[i] = light;
    }
    warm = true;
    const moving = cells.filter((c) => c.n >= 4);
    // Ignore changes to the exposure of the entire frame.
    if (moving.length > 68) return [];
    const count = Math.min(moving.length, 12);
    return Array.from({ length: count }, (_, i) => {
      const c = moving[Math.floor(((i + Math.random()) * moving.length) / count)];
      return { x: 1 - (c.x / c.n + 0.5) / w, y: (c.y / c.n + 0.5) / h };
    });
  };
}

export type View = { yaw: number; pitch: number; zoom: number };
export const front: View = { yaw: 0, pitch: 0, zoom: 1 };
export const angle: View = { yaw: -0.86, pitch: 0.26, zoom: 1 };

// Project a 3D point cloud with an orthographic camera. The z coordinate is time.
export function projection(view: View, end: number, duration: number) {
  const a = Math.cos(view.yaw),
    b = Math.sin(view.yaw);
  const c = Math.cos(view.pitch),
    d = Math.sin(view.pitch);
  const length = Math.max(0.1, duration);
  return (p: Pick<Particle, "x" | "y" | "time">) => {
    const x = (p.x - 0.5) * 1.45, y = p.y - 0.5;
    const z = ((p.time - end) / length + 0.5) * 1.52;
    const depth = z * a - x * b;
    return { x: x * a + z * b, y: y * c - depth * d, z: y * d + depth * c };
  };
}

export function project(p: Pick<Particle, "x" | "y" | "time">, view: View, end: number, duration = seconds) {
  return projection(view, end, duration)(p);
}
