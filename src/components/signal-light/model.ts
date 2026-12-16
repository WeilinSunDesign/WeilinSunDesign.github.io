import * as THREE from "three";

type Profile = [radius: number, y: number][];
const tau = Math.PI * 2;
const tilt = -Math.asin(41 / 156);
const outer = 156;
const inner = 139;
const pathRadius = (outer + inner) / 2;
const globeHeight = 26;

function finish(color: number, roughness: number, metalness = 0) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function add(group: THREE.Group, geometry: THREE.BufferGeometry, material: THREE.MeshStandardMaterial) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = mesh.receiveShadow = !material.transparent;
  group.add(mesh);
  return mesh;
}

// Profiles run up the outside of each part and down the inside.
function turn(group: THREE.Group, material: THREE.MeshStandardMaterial, profile: Profile, segments = 64) {
  return add(group, new THREE.LatheGeometry(
    profile.map(([radius, height]) => new THREE.Vector2(radius, height)), segments,
  ), material);
}

function arc(radius: number, start: number, end: number, count: number): Profile {
  return Array.from({ length: count + 1 }, (_, i) => {
    const a = start + (end - start) * i / count;
    return [radius * Math.sin(a), radius * Math.cos(a)];
  });
}

function buildShade(group: THREE.Group) {
  const opal = finish(0xf8fbff, 0.11);
  opal.transparent = true;
  opal.opacity = 0.39;
  opal.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", `
      float rim = pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.);
      diffuseColor.a += .58 * rim;
      outgoingLight += vec3(.74, .86, 1.) * rim;
      #include <opaque_fragment>
    `);
  };
  opal.depthWrite = false;
  // The 1.2 mm wall rolls around the open mouth onto the carrier's shoulder.
  const shell = turn(group, opal, [
    ...arc(18.8, 0, Math.PI - Math.asin(9.4 / 18.8), 32),
    [9.25, -16.65], [9.25, -17.5], [9.38, -17.71], [9.7, -17.75],
    [9.97, -17.67], [10.15, -17.42],
    ...arc(20, Math.PI - Math.asin(10.4 / 20), 0, 32),
  ], 80);
  // LatheGeometry alternates inside and outside faces around the globe.
  // Draw the inner surface first so translucent reflections have no radial seam.
  const index = shell.geometry.getIndex()!;
  const order = [];
  const stride = index.count / 80;
  const lip = 35 * 6;
  for (const [start, end] of [[0, lip], [lip, stride]]) {
    for (let i = 0; i < index.count; i += stride) {
      for (let j = start; j < end; j++) order.push(index.getX(i + j));
    }
  }
  shell.geometry.setIndex(order);
}

function buildBulb(group: THREE.Group) {
  const brass = finish(0xd09a70, 0.29, 0.76);
  const shoe = finish(0x403b38, 0.38, 0.58);
  const ceramic = finish(0xe8e5dc, 0.26);
  const glass = finish(0xfffcf4, 0.21);

  // Narrow guide between the rails, with a contact on each rail-facing side.
  turn(group, shoe, [
    [0, -1.8], [3.8, -1.8], [4.15, -1.48], [4.15, 3.35],
    [4.6, 3.85], [9.7, 3.85], [9.7, 4.18], [0, 4.18],
  ], 40);
  for (const sign of [-1, 1]) {
    const contact = turn(group, brass, [
      [0, -0.42], [1.34, -0.42], [1.34, 0.27], [1.22, 0.42], [0, 0.42],
    ], 24);
    contact.rotation.z = -sign * Math.PI / 2;
    contact.position.x = sign * 4.25;
  }
  turn(group, brass, [
    [0, 4.18], [10.5, 4.18], [10.7, 4.36], [10.7, 4.75], [10.46, 4.94],
    [5.45, 4.94], [5.25, 5.16], [5.25, 5.91], [5.52, 6.22],
    [9.93, 7.25], [10.29, 7.54], [10.32, 8.04], [10.1, 8.25],
    [9, 8.25], [9, 9.25], [8.66, 9.62], [0, 9.62],
  ]);
  turn(group, ceramic, [
    [0, 9.62], [7.68, 9.62], [7.68, 10.58], [7.34, 10.94], [0, 10.94],
  ], 48);

  // Three folded tubes, visible when the globe is lifted.
  for (const z of [-3.45, 0, 3.45]) {
    const path = new THREE.CurvePath<THREE.Vector3>();
    const left = new THREE.Vector3(-3.55, 31, z);
    const right = new THREE.Vector3(3.55, 31, z);
    path.add(new THREE.LineCurve3(new THREE.Vector3(-3.55, 10.9, z), left));
    path.add(new THREE.CubicBezierCurve3(
      left, new THREE.Vector3(-3.55, 35.73, z), new THREE.Vector3(3.55, 35.73, z), right,
    ));
    path.add(new THREE.LineCurve3(right, new THREE.Vector3(3.55, 10.9, z)));
    add(group, new THREE.TubeGeometry(path, 44, 1.38, 12, false), glass);
  }
}

function buildTrack(group: THREE.Group) {
  const enamel = finish(0xf7f5ef, 0.24, 0.08);
  const conductor = finish(0x64594e, 0.34, 0.64);
  // Each round rail has a recessed strip facing the other rail.
  for (const radius of [outer, inner]) {
    const side = radius === outer ? -1 : 1;
    const crossSection: Profile = [];
    for (let i = 0; i <= 24; i++) {
      const a = 0.17 + (tau - 0.34) * i / 24;
      crossSection.push([radius + side * 3.85 * Math.cos(a), side * 3.85 * Math.sin(a)]);
    }
    const r = (offset: number) => radius + side * offset;
    turn(group, enamel, [
      ...crossSection, [r(3.71), -0.52 * side], [r(3.37), -0.46 * side],
      [r(3.37), 0.46 * side], [r(3.71), 0.52 * side], crossSection[0],
    ], 176);
    turn(group, conductor, [
      [r(3.37), -0.47 * side], [r(3.71), -0.47 * side],
      [r(3.82), -0.37 * side], [r(3.82), 0.37 * side],
      [r(3.71), 0.47 * side], [r(3.37), 0.47 * side],
    ], 176);
  }
}

function buildBase(group: THREE.Group) {
  const body = finish(0xf6f4ed, 0.22, 0.07);
  turn(group, body, [
    ...arc(43.2, 0, Math.acos(2.5 / 43.2), 24),
    [43, 2.15], [32.1, 2.15], [31.9, 1.95], [31.9, 0.25], [32.2, 0],
    [44.25, 0], [44.77, 0.24], [44.97, 0.7], [44.97, 1.16],
    [44.58, 1.34], [44.58, 1.55], [44.94, 1.71],
    ...arc(45, Math.acos(2.1 / 45), 0, 32),
  ], 96);
}

// The concealed components are illustrative. Their recesses and seats nest at spread = 0.
function buildBattery(group: THREE.Group) {
  const casing = finish(0x454648, 0.42, 0.32);
  const contacts = finish(0xd9ab70, 0.25, 0.8);
  turn(group, casing, [
    [0, 0.1], [2.6, 0.1], [2.6, -7.65], [2.95, -8], [30, -8], [30.8, -7.6],
    [31.05, -7.05], [31.05, 5.32], [30.64, 5.54], [30.64, 5.87],
    [31.05, 6.04], [31.05, 6.85], [30.7, 7.43], [30.1, 7.7], [0, 7.7],
  ]);
  for (const x of [-11, 11]) {
    const pad = turn(group, contacts, [
      [0, 7.7], [3.43, 7.7], [3.3, 8], [0, 8],
    ], 28);
    pad.position.x = x;
  }
}

function buildMagnet(group: THREE.Group) {
  turn(group, finish(0x303135, 0.46, 0.55), [
    [8.8, -5], [29.56, -5], [30, -4.56], [30, 4.56], [29.56, 5],
    [6.46, 5], [6.06, 4.6], [6.06, -1.75], [8.58, -1.75],
    [8.58, -4.8], [8.8, -5],
  ], 80);
}

function buildScrew(group: THREE.Group) {
  const steel = finish(0xb3b2ac, 0.3, 0.84);
  // Recessed hex drive under a flanged head.
  const head = new THREE.Shape();
  head.absarc(0, 0, 5.65, 0, tau, false);
  const socket = new THREE.Path();
  for (let i = 0; i < 6; i++) {
    const a = -i * tau / 6;
    const x = 2.31 * Math.cos(a), y = 2.31 * Math.sin(a);
    if (i === 0) socket.moveTo(x, y);
    else socket.lineTo(x, y);
  }
  socket.closePath();
  head.holes.push(socket);
  const cap = new THREE.ExtrudeGeometry(head, {
    depth: 1.12, bevelSegments: 2, bevelSize: 0.18, bevelThickness: 0.18, curveSegments: 20,
  });
  cap.rotateX(Math.PI / 2);
  cap.translate(0, -7.1, 0);
  add(group, cap, steel);
  turn(group, steel, [
    [0, -7.02], [5.83, -7.02], [5.83, -6.26], [6.13, -5.98], [8.1, -5.98],
    [8.32, -5.74], [8.32, -5.16], [8.1, -4.95], [2.36, -4.95],
    [1.97, -4.56], [1.97, 8], [1.62, 8.4], [0, 8.4],
  ], 40);

  // One continuous helical thread with a tapered runout at both ends.
  const thread = new THREE.BufferGeometry();
  const vertices: number[] = [];
  const indices: number[] = [];
  const count = 13 * 24;
  for (let i = 0; i <= count; i++) {
    const a = i * tau / 24;
    const y = -4.12 + 0.9 * i / 24;
    const tip = 1.97 + 0.5 * Math.min(1, i / 12, (count - i) / 12);
    for (const [r, offset] of [[1.93, -0.36], [tip, -0.06], [tip, 0.06], [1.93, 0.36]]) {
      vertices.push(r * Math.sin(a), y + offset, r * Math.cos(a));
    }
    if (i === count) break;
    for (let k = i * 4; k < i * 4 + 3; k++) {
      indices.push(k, k + 4, k + 1, k + 1, k + 4, k + 5);
    }
  }
  thread.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  thread.setIndex(indices);
  thread.computeVertexNormals();
  add(group, thread, steel);
}

/** Dimensions in millimetres. The lamp moves in the inclined rail plane, with +Z facing the viewer. */
export function createLamp() {
  const parts = ["Lampshade", "Bulb", "Track", "Base", "Battery", "Magnet", "Screw"].map(name => {
    const group = new THREE.Group();
    group.name = name;
    return group;
  });
  const [shade, bulb, track, base, battery, magnet, screw] = parts;
  buildShade(shade);
  buildBulb(bulb);
  buildTrack(track);
  buildBase(base);
  buildBattery(battery);
  buildMagnet(magnet);
  buildScrew(screw);

  track.position.y = 45;
  track.rotation.z = tilt;
  const normal = new THREE.Vector3(-Math.sin(tilt), Math.cos(tilt), 0);
  const point = new THREE.Vector3();

  function pose(angle: number, spread: number) {
    point.set(pathRadius * Math.cos(angle), 0, pathRadius * Math.sin(angle))
      .applyQuaternion(track.quaternion).add(track.position);
    bulb.rotation.set(0, -angle, tilt, "ZYX");
    shade.quaternion.copy(bulb.quaternion);
    bulb.position.copy(point).addScaledVector(normal, 43 * spread);
    shade.position.copy(point).addScaledVector(normal, globeHeight + 90 * spread);
    base.position.y = -62 * spread;
    battery.position.y = 18.5 - 105 * spread;
    magnet.position.y = 5.5 - 122 * spread;
    screw.position.y = 8.7 - 151 * spread;
  }

  pose(Math.PI, 0);
  return { parts, pose };
}
