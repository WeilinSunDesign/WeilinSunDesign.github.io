import { useState, type CSSProperties } from "react";
import { RotateCcw } from "lucide-react";
import { moods, palette, type Mood } from "./palette";
import "./ColourStudy.css";

const initial: Record<Mood, number> = {
  Happiness: 85, Surprise: 0, Sadness: 65, Fear: 0, Anger: 0, Disgust: 0,
};

export default function ColourStudy() {
  const [levels, setLevels] = useState(initial);
  const lit = moods.filter(mood => levels[mood] > 0);
  const spacing = lit.length <= 3 ? 0.74 : 2.1 / (lit.length - 1);

  return (
    <div className="ac-divider ac-mix">
      <div className="ac-grid mb-6">
        <h3 className="type-eyebrow">Mixed feelings</h3>
        <p className="type-body @2xl:col-span-3 max-w-[600px]">
          What would happiness and sadness look like together? My original study proposed mixing light to express more than one feeling at a time. Move the sliders to change the brightness of each colour.
        </p>
      </div>
      <figure aria-label="Interactive colour mixing study">
        <div className="ac-light-field" role="img"
          aria-label={lit.length ? lit.map(m => `${palette[m].hue} at ${levels[m]}%`).join(", ") : "All lights off"}>
          {lit.map((mood, i) => (
            <div key={mood} className="ac-glow" style={{
              "--light": palette[mood].colour,
              "--strength": levels[mood] / 100,
              "--offset": (i - (lit.length - 1) / 2) * spacing,
            } as CSSProperties} />
          ))}
          <div className="ac-water" />
        </div>
        <div className="ac-faders">
          {moods.map(mood => {
            const { hue, colour } = palette[mood];
            return (
              <label key={mood} style={{ "--light": colour, "--level": levels[mood] + "%" } as CSSProperties}>
                <span>{mood}</span>
                <span>{hue}</span>
                <input type="range" min="0" max="100" value={levels[mood]}
                  aria-label={mood + " · " + hue + " light"}
                  aria-valuetext={levels[mood] ? levels[mood] + "%" : "Off"}
                  onChange={event => setLevels({ ...levels, [mood]: event.currentTarget.valueAsNumber })} />
              </label>
            );
          })}
        </div>
        <figcaption className="flex justify-between items-center gap-4">
          <span className="type-body-sm text-black/60">Web interpretation of the original light study</span>
          <button type="button" className="ac-link shrink-0 min-h-11 text-sm" onClick={() => setLevels(initial)}>
            <RotateCcw size={14} aria-hidden /> Reset mix
          </button>
        </figcaption>
      </figure>
    </div>
  );
}
