import { useId } from "react";

// Lightweight playback for devices without WebGL 2.
export default function Fallback({ day, colour }: { day: number; colour: string }) {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;
  // Project the moving light onto the same tilted ellipse as the ceramic rail.
  const angle = 3.73 - day * 2 * Math.PI;
  const tilt = 11 * Math.PI / 180;
  const u = 292 * Math.cos(angle);
  const v = 88 * Math.sin(angle);
  const x = 480 + u * Math.cos(tilt) - v * Math.sin(tilt);
  const y = 234 + v * Math.cos(tilt) + u * Math.sin(tilt);
  const scale = 1 + Math.sin(angle) * 0.09;

  return (
    <svg viewBox="0 0 960 460" className="block w-full motion-safe:transition-colors motion-safe:duration-500"
      style={{ color: colour }} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-wall`} x2="1" y2=".55">
          <stop stopColor="#141b23" />
          <stop offset=".52" stopColor="#403e3b" />
          <stop offset="1" stopColor="#75685b" />
        </linearGradient>
        <linearGradient id={`${id}-desk`} x2="0" y2="1">
          <stop stopColor="#514942" />
          <stop offset=".025" stopColor="#68594d" />
          <stop offset=".55" stopColor="#423830" />
          <stop offset="1" stopColor="#242226" />
        </linearGradient>
        <radialGradient id={`${id}-shade`}>
          <stop stopColor="#0c0d11" />
          <stop offset=".56" stopColor="#0c0d11" stopOpacity=".6" />
          <stop offset="1" stopColor="#0c0d11" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-wash`}>
          <stop stopColor="currentColor" />
          <stop offset=".35" stopColor="currentColor" stopOpacity=".42" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-edge`} x2="1" y2=".26">
          <stop stopColor="#b6afa5" />
          <stop offset=".26" stopColor="#605e5d" />
          <stop offset=".65" stopColor="#78726d" />
          <stop offset=".94" stopColor="#e5dfd2" />
          <stop offset="1" stopColor="#ada195" />
        </linearGradient>
        <linearGradient id={`${id}-porcelain`} x2="1" y2=".35">
          <stop stopColor="#fffdf4" />
          <stop offset=".38" stopColor="#b1aba2" />
          <stop offset=".78" stopColor="#fdf9eb" />
          <stop offset="1" stopColor="#f7eddd" />
        </linearGradient>
        <radialGradient id={`${id}-reflection`} gradientUnits="userSpaceOnUse" cx={u} cy={v} r="138">
          <stop stopColor="#fffffc" />
          <stop offset=".4" stopColor="currentColor" stopOpacity=".88" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-base`} cx=".74" cy=".1" r=".96">
          <stop stopColor="#fffef6" />
          <stop offset=".36" stopColor="#e9e4d9" />
          <stop offset=".79" stopColor="#95918b" />
          <stop offset="1" stopColor="#615e5c" />
        </radialGradient>
        <radialGradient id={`${id}-rim`} gradientUnits="userSpaceOnUse" cx={x} cy={y - 23} r="345">
          <stop stopColor="currentColor" stopOpacity=".95" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-bulb`} cx=".45" cy=".38" r=".68">
          <stop stopColor="white" />
          <stop offset=".54" stopColor="#fffdf3" />
          <stop offset=".94" stopColor="currentColor" />
        </radialGradient>
      </defs>

      <rect width="960" height="460" fill={paint("wall")} />
      <ellipse cx={x} cy={y - 65} rx="420" ry="340" fill={paint("wash")} opacity=".52" />
      <rect y="275" width="960" height="185" fill={paint("desk")} />
      <ellipse cx={x} cy="336" rx="280" ry="60" fill={paint("wash")} opacity=".46" />
      <ellipse cx="459" cy="353" rx="405" ry="44" fill={paint("shade")} opacity=".76" />
      <ellipse cx="480" cy="348" rx="129" ry="20" fill={paint("shade")} />
      <ellipse cx="289" cy="346" rx="139" ry="11" fill={paint("shade")} opacity=".72" />

      {/* The rear half of the track passes behind the magnetic base. */}
      {[false, true].map(front => {
        const arc = `M-292 0 A292 88 0 0 ${front ? 0 : 1} 292 0`;
        return (
          <g key={String(front)}>
            {front && (
              <>
                <ellipse cx="480" cy="332" rx="85" ry="19" fill="#393633" />
                <path d="M393 329 a87 87 0 0 1 174 0 a87 18 0 0 1 -174 0"
                  fill={paint("base")} />
                <path d="M393 329 a87 87 0 0 1 174 0 a87 18 0 0 1 -174 0"
                  fill={paint("rim")} />
              </>
            )}
            <g transform="translate(480 234) rotate(11)" fill="none">
              <path d={arc} stroke={paint("edge")} strokeWidth="14" transform="translate(0 7)" />
              <path d={arc} stroke={paint("porcelain")} strokeWidth="14" />
              <path d={arc} stroke="#fffef5" strokeWidth="1.5" opacity=".65" transform="translate(0 -6)" />
              <path d={arc} stroke="#695e53" strokeWidth="2" opacity=".48" />
              <path d={arc} stroke={paint("reflection")} strokeWidth="15" />
            </g>
          </g>
        );
      })}
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <ellipse rx="39" ry="7" fill={paint("shade")} opacity=".6" />
        <ellipse rx="14" ry="4.5" fill="#fffdf4" />
        <circle cy="-26" r="155" fill={paint("wash")} opacity=".82" />
        <circle cy="-26" r="63" fill={paint("wash")} />
        <circle cy="-26" r="27" fill="currentColor" />
        <circle cy="-26" r="27" fill={paint("bulb")} opacity=".88" />
      </g>
    </svg>
  );
}
