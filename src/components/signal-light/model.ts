import * as THREE from "three";
import { partNames } from "./parts";

type Profile = [radius: number, y: number][];
const tau = Math.PI * 2;
const tilt = -Math.asin(41 / 156);
const major = 150, minor = 125, railHeight = 49;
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
  const opal = finish(0xfff9ec, 0.43);
  opal.transparent = true;
  opal.opacity = 0.86;
  opal.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", `
      float rim = pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.);
      diffuseColor.a += .58 * rim;
      outgoingLight += vec3(.35, .32, .28) * rim;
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

const champagne = () => finish(0xead2af, .34, .74);
const pearl = () => finish(0xf4efe3, .41, .06);
const graphite = () => finish(0x484440, .48, .22);

function disc(group: THREE.Group, mat: THREE.MeshStandardMaterial, r: number, bottom: number, top: number, bore = 0) {
  const edge = Math.min(.32, (top-bottom)/3, (r-bore)/3);
  return turn(group, mat, [
    [bore,bottom], [r-edge,bottom], [r,bottom+edge], [r,top-edge],
    [r-edge,top], [bore,top], [bore,bottom],
  ]);
}

function buildCore(group: THREE.Group) {
  const gold = champagne(), dark = graphite(), white = pearl();
  // Captured shoe, magnetic pair and flared cup. The lip meets the opal neck at 8.25 mm.
  disc(group, dark, 2.75, -.3, 4.55);
  disc(group, gold, 2.35, -.65, -.3);
  turn(group, gold, [
    [0,4.55],[5,4.55],[8,4.8],[10.2,5.6],[11.3,6.65],[11.6,7.45],
    [11.4,7.9],[10.85,8.25],[9,8.25],[9,9.4],[0,9.4],
  ]);
  for (const z of [-3,3]) disc(group, gold,.9,4.42,4.64).position.set(-4.5,0,z);
  disc(group, dark,8.7,9.4,10);
  disc(group, white,8.1,10,14);
  disc(group, gold,8.3,14,14.7);
  disc(group, finish(0x496963,.52),8,14.7,15.4);
  const led = finish(0xffdf98,.24);
  for (let i=0;i<8;i++) {
    const angle = i*tau/8;
    disc(group,led,1.18,15.4,16).position.set(5.1*Math.cos(angle),0,5.1*Math.sin(angle));
  }
  disc(group,white,2.4,15.4,16);
  const frost = finish(0xfff5df,.52);
  frost.transparent = true;
  frost.opacity = .55;
  frost.depthWrite = false;
  turn(group,frost,[[7.7,15.4],[7.7,22],...arc(7.7,Math.PI/2,0,20).slice(1)
    .map(([r,y]): [number,number] => [r,22+y])]);
}

// Sweep a section along the true outward normal so the channel keeps a constant width.
function orbit(group: THREE.Group, material: THREE.MeshStandardMaterial, section: Profile, dockOpening = false) {
  const mesh = turn(group,material,section.map(([r,y])=>[major+r,y]),192);
  const pos = mesh.geometry.attributes.position;
  for (let i=0;i<pos.count;i++) {
    const x=pos.getX(i), z=pos.getZ(i), r=Math.hypot(x,z);
    const c=x/r, s=z/r, d=(r-major)/Math.hypot(minor*c,major*s);
    pos.setXYZ(i,major*c+d*minor*c,pos.getY(i),minor*s+d*major*s);
  }
  mesh.geometry.computeVertexNormals();
  if (dockOpening) {
    // Omit the short length centred on +X where the roller meets the belt.
    const stride = (section.length - 1) * 6;
    const index = mesh.geometry.getIndex()!;
    mesh.geometry.setIndex(Array.from(index.array).filter((_, i) => Math.abs(Math.floor(i/stride) - 47.5) > 2));
  }
}

function buildTrack(group: THREE.Group) {
  const gold = champagne(), ivory = pearl();
  for (const side of [1,-1]) {
    const band = (mat: THREE.MeshStandardMaterial, profile: Profile) => {
      if (side < 0) profile.reverse();
      orbit(group,mat,profile.map(([r,y])=>[side*r,y]));
    };
    band(gold,[[3,-3.4],[8,-3.4],[9.25,-2.94],[9.85,-2.12],[10,-1],
      [10,1.7],[9.8,2.5],[9.35,3.25],[8.7,3.76],[8.05,3.95],
      [4.5,3.95],[3.6,3.55],[3,2.7],[3,-3.4]]);
    band(ivory,[[4.5,3.95],[8.05,3.95],[7.7,4.22],[6.2,4.38],[4.85,4.2],[4.5,3.95]]);
  }
  orbit(group,graphite(),[[-8,-3.4],[-7,-4.15],[7,-4.15],[8,-3.4],[-8,-3.4]],true);
  const pads = finish(0xf6c476,.23,.8);
  for (const z of [-3,3]) disc(group,pads,.88,4.13,4.48).position.set(major-4.5,0,z);
}

function buildDrive(group: THREE.Group, shuttle: THREE.Group) {
  const dark=graphite(), gold=champagne(), steel=finish(0xbcb8ae,.26,.78);
  orbit(group,dark,[[-2.7,-3.28],[2.7,-3.28],[2.7,-1.93],[-2.7,-1.93],[-2.7,-3.28]]);
  orbit(group,gold,[[-.32,-1.93],[.32,-1.93],[.32,-1.84],[-.32,-1.84],[-.32,-1.93]]);
  disc(shuttle,steel,2.82,-1.84,-.68);
  group.add(shuttle);
  // Pancake motor and friction wheel at the low end, below the rail cover.
  const x = major-23;
  disc(group,dark,10.7,-8.4,1.8).position.x=x;
  disc(group,steel,10.25,1.8,2.65).position.x=x;
  disc(group,gold,4,2.65,3.2).position.x=x;
  disc(group,steel,2,3.2,4.65).position.x=x;
  // Radial output shaft. The roller turns tangentially against the underside of the belt.
  const roller = new THREE.Group();
  roller.position.set(major,-5.68,0);
  roller.rotation.z = -Math.PI/2;
  group.add(roller);
  disc(roller,steel,1,-13,3);
  disc(roller,gold,1.9,-9.5,-3);
  disc(roller,dark,2.4,-2.6,2.6);
}

function buildBase(group: THREE.Group) {
  const body=pearl(), gold=champagne(), dark=graphite();
  // Hollow pebble with a recessed service opening and a flush touch inlay.
  turn(group,body,[
    [0,31],[10,30.6],[22,28],[34,23],[42,17],[46,10],[46,4],[42,3],
    [42,2],[48,2],[50,2.6],[51,4],[51.3,6],[51,9],[49.8,13],
    [47,17.6],[43,21.5],[38,25],[31,28.4],[23,31],[15,32.7],[8,33.5],[0,33.75],
  ],112);
  disc(group,gold,48,1.25,2,42);
  disc(group,dark,46,.02,1.25,42);
  disc(group,gold,5,33.62,33.86,4.5);
  // Tapered spine and dock carry the tilted loop back to the weighted foot.
  const spine = new THREE.Shape();
  spine.moveTo(42,1.5);
  spine.lineTo(124,1.5);
  spine.quadraticCurveTo(130,1.5,130,4.4);
  spine.lineTo(111,6);
  spine.bezierCurveTo(76,6,63,7,42,19);
  spine.closePath();
  const bridge = new THREE.ExtrudeGeometry(spine,{depth:17,bevelSegments:5,bevelSize:1,bevelThickness:1});
  bridge.translate(0,0,-8.5);
  add(group,bridge,body);
  const dock = new THREE.Group();
  dock.rotation.z=tilt;
  dock.position.y=railHeight;
  group.add(dock);
  const profile: Profile = [[10.9,-9],[15,-9],[15,-7.2],[13.9,-6.7],[13.1,-4.2],
    [12.6,1.5],[12.3,3],[11.6,4.1],[10.8,4.65],[9.6,5],[0,5],
    [0,4.8],[9.9,4.8],[10.9,3.2],[10.9,-9]];
  const housing = turn(dock,body,profile);
  housing.position.x=major-23;
  // Leave an exit for the motor shaft between the two support lugs.
  const faces = housing.geometry.getIndex()!;
  const edges = profile.length-1;
  housing.geometry.setIndex(Array.from(faces.array).filter((_,i) => {
    const side = Math.floor(i/(6*edges));
    const edge = Math.floor(i/6)%edges;
    return Math.abs(side-15.5)>2 || (edge>3 && edge<edges-1);
  }));
  for (const z of [-6.5,6.5]) {
    add(dock,new THREE.BoxGeometry(8,2.6,4),gold).position.set(141,-5.35,z);
  }
  disc(dock,gold,9.65,5,5.23,9.1).position.x=major-23;
}

function buildController(group: THREE.Group) {
  const gold=champagne(), dark=graphite();
  disc(group,dark,35,-4.5,3,2.6);
  disc(group,finish(0x335b56,.5),34,3,4,2.6);
  disc(group,gold,33,4,4.12,32.55);
  for (let i=0;i<6;i++) {
    const a=i*tau/6;
    disc(group,gold,1.5,4,4.25,.65).position.set(29*Math.cos(a),0,29*Math.sin(a));
  }
  for (const [x,z,w,d] of [[12,0,12,12],[-13,0,9,16],[0,18,17,5],[0,-18,17,5]]) {
    add(group,new THREE.BoxGeometry(w,1.9,d),dark).position.set(x,5,z);
    for(let i=0;i<6;i++) for(const side of [-1,1]) {
      add(group,new THREE.BoxGeometry(.7,.3,1.8),gold).position.set(x+w*(i-2.5)/6,4.18,z+side*(d/2+.5));
    }
  }
}

function buildPlate(group: THREE.Group) {
  const steel=finish(0x918a81,.44,.68);
  turn(group,steel,[[9,0],[41,0],[41.8,.5],[41.8,2.5],[41,3],[36,3],[36,5],
    [6,5],[6,3.46],[8.65,3.46],[8.65,.3],[9,0]],96);
  disc(group,graphite(),40,.02,.5,38);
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

export function createLamp() {
  const parts = partNames.map(name => {
    const group = new THREE.Group();
    group.name = name;
    return group;
  });
  const [shade, core, track, drive, base, board, plate, screw] = parts;
  const shuttle = new THREE.Group();
  buildShade(shade);
  buildCore(core);
  buildTrack(track);
  buildBase(base);
  buildController(board);
  buildPlate(plate);
  buildScrew(screw);
  buildDrive(drive, shuttle);

  track.position.y = railHeight;
  track.rotation.z = tilt;
  drive.rotation.z = tilt;
  const normal = new THREE.Vector3(0,1,0).applyQuaternion(track.quaternion);
  const point = new THREE.Vector3();

  function pose(angle: number, spread: number) {
    const c=Math.cos(angle), s=Math.sin(angle);
    shuttle.position.set(major*c,0,minor*s);
    point.copy(shuttle.position).applyQuaternion(track.quaternion).add(track.position);
    core.rotation.set(0, -Math.atan2(major*s,minor*c), tilt, "ZYX");
    shade.quaternion.copy(core.quaternion);
    core.position.copy(point).addScaledVector(normal,43*spread);
    shade.position.copy(point).addScaledVector(normal,globeHeight+90*spread);
    drive.position.y = railHeight-46*spread;
    base.position.y = -96*spread;
    board.position.y = 10-129*spread;
    plate.position.y = .6-146*spread;
    screw.position.y = 9-177*spread;
  }

  pose(Math.PI,0);
  return { parts, pose };
}
