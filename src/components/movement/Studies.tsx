import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { project, seconds } from "./trace";

export function TimeStudy() {
  const [turn, setTurn] = useState(55);
  const view = { yaw: (-turn * Math.PI) / 180, pitch: 0.22 * Math.sin((turn * Math.PI) / 90), zoom: 1 };
  const spot = (x: number, y: number, time: number) => {
    const v = project({ x, y, time }, view, seconds);
    return { x: 350 + v.x * 318, y: 187 + v.y * 298 };
  };
  const slices = [0, 3, 6, 9, 12, 15];
  const wave = Array.from({ length: 210 }, (_, i) => {
    const t = i / 209;
    return spot(0.5 + 0.24 * Math.sin(t * 4 * Math.PI), 0.5 + 0.36 * Math.cos(t * 4 * Math.PI), t * seconds);
  });
  return (
    <figure className="mv-diagram">
      <svg
        viewBox="0 0 700 380"
        className="w-full"
        role="img"
        aria-label="A hand draws two circles. Rotating the view reveals the circles as a spiral over fifteen seconds."
      >
        {slices.map((t) => {
          const rect = [
            [0.1, 0.08],
            [0.9, 0.08],
            [0.9, 0.92],
            [0.1, 0.92],
          ].map(([x, y]) => spot(x, y, t));
          return (
            <polygon
              key={t}
              points={rect.map((p) => p.x + "," + p.y).join(" ")}
              fill="#f9aaa0"
              fillOpacity=".045"
              stroke="#904f48"
              strokeOpacity=".34"
              strokeDasharray="3 4"
            />
          );
        })}
        {wave.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={2.2 + i / 62} fill="#cc4a46" opacity={0.24 + i / 310} />
        ))}
      </svg>
      <div className="mv-angle">
        <button onClick={() => setTurn(0)}>Front</button>
        <input
          type="range"
          aria-label="Time diagram angle"
          aria-valuetext={turn + " degrees"}
          min={0}
          max={90}
          value={turn}
          onChange={(e) => setTurn(e.target.valueAsNumber)}
        />
        <button onClick={() => setTurn(90)}>Side</button>
      </div>
    </figure>
  );
}

// Viewports into the two original portfolio sheets, measured on a 1070-unit grid.
function Detail({
  x,
  y,
  w,
  h,
  alt,
  board = "experiments",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  alt: string;
  board?: string;
}) {
  return (
    <div className="relative overflow-hidden" style={{ aspectRatio: w / h }}>
      <img
        loading="lazy"
        decoding="async"
        className="absolute max-w-none h-auto"
        src={"/movement/" + board + ".jpg"}
        alt={alt}
        style={{ width: 107000 / w + "%", left: (-100 * x) / w + "%", top: (-100 * y) / h + "%" }}
      />
    </div>
  );
}

const frames = [
  [44, 43, "Entering the frame"],
  [126, 125, "Stepping forward"],
  [207, 206, "Reaching out"],
  [289, 289, "Crossing the room"],
] as const;
export function Archive() {
  const [index, setIndex] = useState(0);
  const [input, output, description] = frames[index];
  return (
    <>
      <div className="mv-row">
        <div>
          <p className="type-eyebrow">Processing · 2023</p>
          <p className="type-body-key">
            I tested the camera in a room with a curtain behind me, walking from one side of the frame to the
            other.
          </p>
          <p className="type-body">
            The sketch reduced each frame to an 80 × 60 image and blurred it before detecting blobs. Each
            detected region gave me a position for a new particle. A single body could produce several points
            at once.
          </p>
        </div>
        <div className="mv-pair">
          <Detail
            x={26.5}
            y={232.5}
            w={137}
            h={124}
            alt="Testing a Processing sketch on a laptop in front of a monitor"
          />
          <Detail x={285.5} y={206.5} w={111} h={150.5} alt="Contact sheet of the original movement tests" />
        </div>
      </div>
      <div className="mv-row">
        <div>
          <p className="type-eyebrow">Input and output</p>
          <p className="type-body-key">{description}</p>
          <p className="type-body">
            Compare four moments from the original camera test with the particles they produced.
          </p>
          <div className="mv-frames">
            {frames.map((f, i) => (
              <button key={i} aria-label={f[2]} aria-pressed={index === i} onClick={() => setIndex(i)}>
                0{i + 1}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Detail
            x={808.5}
            y={input + 3}
            w={105.5}
            h={63}
            alt={description + " in the original camera test"}
          />
          <Detail
            x={938}
            y={output + 3}
            w={105.5}
            h={63}
            alt={"Particle pattern for " + description.toLowerCase()}
          />
        </div>
      </div>
      <div className="mv-row">
        <div>
          <p className="type-eyebrow">Colour and gravity</p>
          <p className="type-body-key">The same pink on two surfaces</p>
          <p className="type-body">
            On white, overlapping circles build up like pigment. On black, individual points stay visible as
            they fall. I varied their diameter from 10 to 60 pixels and kept at most 80 on screen.
          </p>
          <div className="mv-swatches" aria-label="Original colour range">
            {["#ffb4b4", "#ffb478", "#ff78b4", "#ff7878"].map((c) => (
              <span key={c} title={c} style={{ background: c }} />
            ))}
          </div>
          <p className="type-body">
            A particle gains speed as it falls. At the floor, it reverses direction with 80% of its speed.
            Each bounce is a little lower.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[57, 205].flatMap((y) =>
            [674, 868].map((x) => (
              <Detail
                key={x + y}
                board="process"
                x={x}
                y={y}
                w={175}
                h={131}
                alt={"Original particle study on " + (y === 57 ? "white" : "black")}
              />
            )),
          )}
        </div>
      </div>
      <div className="mv-row">
        <div>
          <p className="type-eyebrow">Original code</p>
          <p className="type-body">
            I reconstructed the interaction from these two portfolio sheets. The excerpt shows the motion rule
            in my Processing sketch.
          </p>
          <div className="mv-sources">
            <a href="/movement/experiments.jpg" target="_blank" rel="noreferrer">
              Tests and workflow <ArrowUpRight size={15} />
            </a>
            <a href="/movement/process.jpg" target="_blank" rel="noreferrer">
              Code and final studies <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <pre className="mv-code">
          <code>{`void move() {
  speed = speed + gravity;
  y = y + speed;

  if (y > height) {
    speed = speed * -0.8;
    y = height;
  }
}`}</code>
        </pre>
      </div>
    </>
  );
}
