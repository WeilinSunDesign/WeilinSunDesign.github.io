import * as T from "three";

// Wide softboxes reflected in the paint, diffuser and machined edges.
function softboxes() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const sweep = ctx.createLinearGradient(0, 0, 0, 256);
  sweep.addColorStop(0, "#e6e8ed");
  sweep.addColorStop(.34, "#878b93");
  sweep.addColorStop(.51, "#303039");
  sweep.addColorStop(.54, "#7b7c80");
  sweep.addColorStop(.8, "#41424a");
  sweep.addColorStop(1, "#24252a");
  ctx.fillStyle = sweep;
  ctx.fillRect(0, 0, 512, 256);
  for (const [x, y, w, h] of [[18, 74, 62, 33], [85, 74, 7, 33], [170, 48, 88, 10],
    [290, 68, 13, 72], [345, 35, 89, 56], [467, 96, 28, 22]]) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, y, w, h);
  }
  const map = new T.CanvasTexture(canvas);
  map.mapping = T.EquirectangularReflectionMapping;
  map.colorSpace = T.SRGBColorSpace;
  return map;
}

export function studio(scene: T.Scene, inspection: boolean) {
  const env = softboxes();
  scene.environment = env;
  scene.environmentIntensity = inspection ? .88 : .40;
  const key = new T.DirectionalLight(inspection ? 0xfff9f3 : 0xffe9cd, inspection ? 1.90 : 1.14);
  key.position.set(-4, 6, 3);
  const rim = new T.DirectionalLight(inspection ? 0xf1f6ff : 0xfff3de, inspection ? 2.65 : 1.84);
  rim.position.set(3, 3, -5);
  scene.add(key, rim, new T.HemisphereLight(0xe0edff, 0xffe8dc, inspection ? .74 : .26));
  return env;
}

// Ground shading in millimetres. The distance to the tilted rail determines
// the softness of its contact shadow. A point source follows the diffuser.
const groundFragment = /* glsl */ `
  uniform vec3 bulb;
  uniform vec3 hue;
  varying vec3 world;
  float gaussian(float x) { return exp(-x*x); }
  void main() {
    vec2 p = world.xz;
    float depth = dot(p, vec2(.523, .853));
    float across = dot(p, vec2(.853, -.523));
    vec3 light = bulb - world;
    float radius = length(p);
    float falloff = gaussian(across / 330.) * gaussian(depth / 540.);
    float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))))-.5;
    vec3 surface = mix(vec3(.082,.088,.102), vec3(.33,.307,.288), falloff);
    surface += .084 * gaussian((across-154.)/170.) * gaussian((depth+70.)/300.);
    // Broad occlusion, foot contact, then soft shadows of both rings.
    surface *= 1.-.64 * gaussian(length((p-vec2(12.,-4.))*vec2(.68,1.))/73.);
    surface *= 1.-.92 * gaussian(max(0.,radius-48.)/10.);
    float x = clamp(p.x / .965, -156.,156.);
    float height = max(0.,45.-.263*x);
    float d = length(vec2(p.x/.965, p.y*1.2));
    float width = 4. + .60 * height;
    float rings = gaussian((d-156.)/width) + gaussian((d-144.)/width);
    surface *= 1. - .78 * rings * 5.0 / (5.+height);
    surface *= 1. - .19 * gaussian((d-150.)/43.);
    // Diffuse pool and the grazing reflection towards the camera.
    float power = min(1.8, 7600. / (3400.+dot(light,light)));
    vec3 l = normalize(light);
    float gloss = pow(max(0., dot(reflect(-l,vec3(0.,1.,0.)),normalize(cameraPosition-world))), 20.);
    surface += hue * hue * (power * (.20 + .36*l.y) + .21 * gloss);
    gl_FragColor = vec4(surface + grain*.012, 1.);
  }
`;

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!;
  const gradient = ctx.createRadialGradient(128,128,0,128,128,128);
  for (const [r, a] of [[0,.67],[.17,.32],[.205,.23],[.29,.115],[.48,.048],[.72,.018],[1,0]]) {
    gradient.addColorStop(r, "rgba(255,255,255," + a + ")");
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(0,0,256,256);
  return new T.CanvasTexture(c);
}

export function lightStudy(scene: T.Scene, parts: T.Group[]) {
  const [shade, , track, , base] = parts;
  // Occlude the underside where the enamel approaches the tabletop.
  for (const group of [track, base]) group.traverse(node => {
    if (!(node instanceof T.Mesh)) return;
    node.material.onBeforeCompile = (shader: T.WebGLProgramParametersWithUniforms) => {
      shader.vertexShader = "varying float clearance;\n" + shader.vertexShader
        .replace("#include <begin_vertex>", `
          #include <begin_vertex>
          clearance = (modelMatrix * vec4(position, 1.)).y;
        `);
      shader.fragmentShader = "varying float clearance;\n" + shader.fragmentShader
        .replace("#include <opaque_fragment>", `
          outgoingLight *= 1. - .69 * exp(-max(clearance, 0.) / 6.);
          #include <opaque_fragment>
        `);
    };
  });

  const light = new T.PointLight(0xffffff, 4500, 480, 2);
  const hue = new T.Color();
  const target = new T.Color();
  const uniforms = { bulb: { value: light.position }, hue: { value: hue }, brightness: { value: 1 } };
  const ground = new T.Mesh(new T.PlaneGeometry(4000, 4000), new T.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      varying vec3 world;
      void main() {
        world = (modelMatrix * vec4(position,1.)).xyz;
        gl_Position = projectionMatrix*viewMatrix*vec4(world,1.);
      }
    `,
    fragmentShader: groundFragment,
  }));
  ground.rotation.x = -Math.PI/2;

  const wall = new T.Mesh(new T.PlaneGeometry(2200, 1000), new T.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      varying vec3 world;
      varying vec2 coord;
      void main() {
        coord = position.xy;
        world = (modelMatrix * vec4(position,1.)).xyz;
        gl_Position = projectionMatrix*viewMatrix*vec4(world,1.);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 world;
      varying vec2 coord;
      uniform vec3 bulb;
      uniform vec3 hue;
      void main() {
        vec2 delta = coord - vec2(228.,510.);
        float wash = exp(-dot(delta,delta)/183000.);
        vec3 wall = mix(vec3(.083,.094,.115), vec3(.437,.407,.373), wash);
        vec3 light = world - bulb;
        wall += hue * hue * .46 * exp(-dot(light,light)/64000.);
        wall *= 1. - .33 * exp(-world.y/18.);
        float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))))-.5;
        gl_FragColor = vec4(wall + grain*.017,1.);
      }
    `,
  }));
  wall.rotation.y = .55;
  wall.position.set(-205,0,-243);

  const opal = new T.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      varying vec3 n;
      varying vec3 v;
      void main() {
        n = normalMatrix*normal;
        vec4 pos = modelViewMatrix*vec4(position,1.);
        v = -pos.xyz;
        gl_Position = projectionMatrix*pos;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 n;
      varying vec3 v;
      uniform vec3 hue;
      uniform float brightness;
      void main(){
        vec3 normal = normalize(n);
        float facing = max(0.,dot(normal,normalize(v)));
        float glow = pow(facing,.62);
        vec3 body = mix(hue*.95,vec3(1.),.03+.55*glow+.06*normal.y);
        float spec = pow(max(0.,dot(normal,normalize(vec3(-.46,.62,.63)))),24.);
        vec3 unlit = vec3(.56,.52,.48) * (.85+.26*normal.y+.15*facing);
        gl_FragColor = vec4(mix(unlit,body,brightness) + .24*spec,1.);
      }
    `,
  });
  shade.traverse(node => {
    if (node instanceof T.Mesh) {
      node.material.dispose();
      node.material = opal;
    }
  });
  const halo = new T.Sprite(new T.SpriteMaterial({
    map: glowTexture(), blending: T.AdditiveBlending, transparent: true,
    depthWrite: false, depthTest: false, toneMapped: false, opacity: .43,
  }));
  halo.scale.set(205,205,1);
  // Draw the bloom in screen space over the entire diffuser.
  scene.add(ground, wall, light, halo);
  let lastDay = -1;
  return (colour: string, day: number, brightness = 1) => {
    // Ease colour changes during playback and snap immediately on seeks.
    const delta = day - lastDay;
    target.set(colour);
    light.color.lerp(target, delta > 0 && delta < .01 ? 1 - Math.exp(-delta * 320) : 1);
    lastDay = day;
    hue.copy(light.color).convertLinearToSRGB();
    uniforms.brightness.value = brightness;
    light.intensity = 4500 * brightness;
    halo.material.opacity = .43 * brightness;
    hue.multiplyScalar(Math.sqrt(brightness));
    shade.getWorldPosition(light.position);
    halo.material.color.copy(light.color);
    halo.position.copy(light.position);
  };
}
