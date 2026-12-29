import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { createLamp } from "./model";
import { lightStudy, studio } from "./studio";

export type Study = { day: number; colour: string; brightness?: number };
export type Assembly = { spread: number; part: number | null };
export type Frame = Study | Assembly;
export type Stage = ReturnType<typeof mountStage>;

const start = Math.PI;
const normal = new T.Vector3(41 / 156, Math.sqrt(1 - (41 / 156) ** 2), 0);
const viewDirection = new T.Vector3(.46, .22, 1).normalize();

function guide() {
  const line = new T.Line(
    new T.BufferGeometry().setFromPoints([new T.Vector3(), new T.Vector3(0, 1, 0)]),
    new T.LineDashedMaterial({ color: 0x87939c, dashSize: 3, gapSize: 3 }),
  );
  return (scene: T.Scene, origin: T.Vector3, end: T.Vector3) => {
    if (!line.parent) scene.add(line);
    line.geometry.setFromPoints([origin, end]);
    line.geometry.computeBoundingSphere();
    line.computeLineDistances();
  };
}

export function mountStage(canvas: HTMLCanvasElement, initial: Frame, inspect: (i: number) => void) {
  let frame = initial;
  const assembly = "spread" in initial;
  const renderer = new T.WebGLRenderer({ canvas, alpha: assembly, antialias: true });
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  const scene = new T.Scene();
  const env = studio(scene, assembly);
  const { parts, pose } = createLamp();
  scene.add(...parts);
  const illuminate = assembly ? null : lightStudy(scene, parts);
  const upper = assembly && guide(), lower = assembly && guide();
  const camera = assembly
    ? new T.OrthographicCamera(-1, 1, 1, -1, 1, 2400)
    : new T.PerspectiveCamera(13, 2, 1, 4000);
  const controls = camera instanceof T.OrthographicCamera ? new OrbitControls(camera, canvas) : null;
  const pins = canvas.parentElement!.querySelectorAll<HTMLElement>("[data-part]");
  const projected = new T.Vector3();
  const railAnchor = new T.Vector3(65, 0, -119);
  const center = new T.Vector3();
  let aspect = 1, raf = 0;
  function draw() {
    raf = 0;
    renderer.render(scene, camera);
    if (!("spread" in frame)) return;
    // Only label the front elevation. Hide the leaders while inspecting the back
    // or underside, where the two axes can project onto one another.
    const show = frame.part === null && frame.spread > .96 &&
      controls!.getPolarAngle() > 1.2 && controls!.getPolarAngle() < 1.68 &&
      controls!.target.distanceToSquared(center) < 1 &&
      Math.abs(controls!.getAzimuthalAngle() - .43) < .27 && camera.zoom <= 1;
    pins.forEach((el, i) => {
      projected.copy(parts[i].position);
      if (i === 1) projected.addScaledVector(normal, 14);
      if (i === 2) parts[2].localToWorld(projected.copy(railAnchor));
      if (i === 4) projected.y += 17;
      if (i === 3) parts[3].localToWorld(projected.set(127,0,0));
      projected.project(camera);
      el.hidden = !show || Math.abs(projected.x) > .88 || Math.abs(projected.y) > .96;
      if (el.hidden) return;
      el.style.left = (50 + 50 * projected.x) + "%";
      el.style.top = (50 - 50 * projected.y) + "%";
      el.dataset.side = i === 4 || i === 6 ? "left" : "right";
    });
  }

  function invalidate() {
    if (!raf) raf = requestAnimationFrame(draw);
  }

  function update(next: Frame, reset = false) {
    const previous = frame;
    frame = next;
    if ("day" in next && camera instanceof T.PerspectiveCamera) {
      pose(start - next.day * Math.PI * 2, 0);
      illuminate!(next.colour, next.day, next.brightness);
    } else if ("spread" in next && camera instanceof T.OrthographicCamera && controls) {
      const { spread, part } = next;
      pose(start, spread);
      const whole = part === null;
      parts.forEach((group, i) => { group.visible = whole || part === i; });
      let size: number;
      if (whole) {
        if (upper) upper(scene, parts[1].position.clone().addScaledVector(normal, -43 * spread), parts[0].position);
        if (lower) lower(scene, parts[2].position, parts[7].position);
        center.set(0, 58 - spread * 40, 0);
        // Keep the 320 mm orbit in frame even when viewed directly overhead.
        size = Math.max(352 + spread * 124, (396 + 46 * spread) / aspect);
      } else {
        const box = new T.Box3().setFromObject(parts[part], true);
        box.getCenter(center);
        const dims = box.getSize(new T.Vector3());
        size = Math.max(dims.x, dims.y, dims.z) * 1.52 / Math.min(1, aspect);
      }
      scene.children.forEach(obj => { if (obj instanceof T.Line) obj.visible = whole && spread > .03; });
      camera.left = -size * aspect / 2;
      camera.right = -camera.left;
      camera.top = size / 2;
      camera.bottom = -size / 2;
      if (reset || !("part" in previous) || previous.part !== part) {
        camera.zoom = 1;
        camera.position.copy(center).addScaledVector(viewDirection, 900);
      } else {
        camera.position.sub(controls.target).add(center);
      }
      controls.target.copy(center);
      camera.updateProjectionMatrix();
      controls.update();
    }
    invalidate();
  }

  function resize() {
    const w = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!w || !height) return;
    aspect = w / height;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2, 1800 / Math.max(w,height)));
    renderer.setSize(w, height, false);
    if (camera instanceof T.PerspectiveCamera) {
      camera.aspect = aspect;
      camera.fov = 2 * Math.atan(Math.max(192, 411 / aspect) / 1740) * 180 / Math.PI;
      const focus = new T.Vector3(0, 60, 0);
      camera.position.setFromSphericalCoords(870, Math.PI / 2 - .175, .55).add(focus);
      camera.lookAt(focus);
      camera.updateProjectionMatrix();
    }
    update(frame);
  }

  function zoom(factor: number) {
    camera.zoom = T.MathUtils.clamp(camera.zoom * factor, .72, 5);
    camera.updateProjectionMatrix();
    invalidate();
  }

  function key(event: KeyboardEvent) {
    if (!controls) return;
    const { key } = event;
    if (key === "+" || key === "=" || key === "-") zoom(key === "-" ? .8 : 1.25);
    else if (key === "Home") update(frame, true);
    else if (key.startsWith("Arrow")) {
      const orbit = new T.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
      if (key === "ArrowUp" || key === "ArrowDown") orbit.phi += key === "ArrowUp" ? -.15 : .15;
      else orbit.theta += key === "ArrowLeft" ? -.15 : .15;
      camera.position.setFromSpherical(orbit.makeSafe()).add(controls.target);
      controls.update();
    } else return;
    event.preventDefault();
  }

  const down = new T.Vector2();
  const ray = new T.Raycaster();
  function pointerDown(e: PointerEvent) {
    if (e.isPrimary) down.set(e.clientX, e.clientY);
    else down.set(Infinity, Infinity);
  }
  function pointerUp(e: PointerEvent) {
    if (!("spread" in frame) || frame.part !== null || e.button || down.distanceTo(new T.Vector2(e.clientX, e.clientY)) > 5) return;
    const bounds = canvas.getBoundingClientRect();
    ray.setFromCamera(new T.Vector2((e.clientX - bounds.left) / bounds.width * 2 - 1,
      1 - (e.clientY - bounds.top) / bounds.height * 2), camera);
    let hit = ray.intersectObjects(parts)[0]?.object;
    if (!hit) return;
    while (hit.parent && hit.parent !== scene) hit = hit.parent;
    const index = parts.indexOf(hit as T.Group);
    if (index >= 0) inspect(index);
  }
  // Leave ordinary page scrolling alone until the visitor engages the canvas.
  function wheel(e: WheelEvent) {
    if (document.activeElement !== canvas && !e.ctrlKey) e.stopImmediatePropagation();
  }
  if (controls) {
    controls.enablePan = true;
    controls.minZoom = .72;
    controls.maxZoom = 5;
    controls.addEventListener("change", invalidate);
    canvas.addEventListener("keydown", key);
    canvas.addEventListener("wheel", wheel, true);
    canvas.addEventListener("pointerdown", pointerDown);
    canvas.addEventListener("pointerup", pointerUp);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  update(initial, true);

  return {
    update, zoom,
    reset: () => update(frame, true),
    dispose() {
      observer.disconnect();
      cancelAnimationFrame(raf);
      controls?.dispose();
      canvas.removeEventListener("keydown", key);
      canvas.removeEventListener("wheel", wheel, true);
      canvas.removeEventListener("pointerdown", pointerDown);
      canvas.removeEventListener("pointerup", pointerUp);
      const materials = new Set<T.Material>();
      scene.traverse(node => {
        if (node instanceof T.Mesh || node instanceof T.Line || node instanceof T.Sprite) {
          node.geometry.dispose();
          materials.add(node.material);
        }
      });
      for (const material of materials) {
        if (material instanceof T.SpriteMaterial) material.map?.dispose();
        material.dispose();
      }
      env.dispose();
      renderer.dispose();
    },
  };
}
