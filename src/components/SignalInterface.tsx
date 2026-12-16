import { Fragment, useState } from "react";
import ResponsiveImage from "./ResponsiveImage";

// The original exports include a menu and a device list with the same basename.
// Match the screen contents rather than deriving filenames from the labels.
const screens = {
  welcome: { label: "Welcome", file: "home.webp", alt: "Two overlapping circles on the welcome screen" },
  login: { label: "Sign in", file: "login.webp", alt: "Options to sign in or create an account" },
  register: { label: "Register", file: "register-account.webp", alt: "Registration form for a new resident" },
  menu: { label: "Menu", file: "control-center.webp", alt: "Six app sections arranged along a circular menu" },
  devices: { label: "Control center", file: "control-center.jpg", alt: "Room filters and switches for connected devices" },
  personal: { label: "Personal page", file: "personal-page.webp", alt: "Kim’s daily activity and health overview" },
  room: { label: "Room", file: "room.webp", alt: "Bedroom view with readings from the room’s sensors" },
  emotion: { label: "Emotion", file: "emotion.webp", alt: "Emotion icons and a grid of individual Signal Lights" },
  light: { label: "Kim’s Light", file: "emotion3.png", alt: "Illustrative emotion readings beneath a coloured glow" },
  notifications: { label: "Notifications", file: "notification.webp", alt: "List of recent messages and alerts" },
  settings: { label: "Settings", file: "setting.webp", alt: "Account and app preferences" },
  profile: { label: "User info", file: "user-info.webp", alt: "Resident profile and contact fields" },
};
type Screen = keyof typeof screens;

const onboarding: Screen[] = ["welcome", "login", "register"];
const branches: [Screen, Screen?][] = [
  ["devices"], ["personal"], ["room"], ["emotion", "light"], ["notifications"], ["settings", "profile"],
];
const lightPath: Screen[] = ["menu", "emotion", "light"];
const colours = [
  { label: "Yellow", swatch: "#f1b93c", file: screens.light.file },
  { label: "Blue", swatch: "#295985", file: "emtion2.png" },
  { label: "Red", swatch: "#e56570", file: "signal-lamp.webp" },
];

export default function SignalInterface() {
  const [active, setActive] = useState<Screen>("light");
  const [colour, setColour] = useState(colours[0]);
  const screen = screens[active];
  const isLight = active === "light";
  const file = isLight ? colour.file : screen.file;

  const node = (id: Screen) => (
    <button
      type="button"
      aria-pressed={id === active}
      onClick={() => setActive(id)}
      className={`h-11 w-full cursor-pointer border px-2 py-[6px] text-[13px] leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 @3xl:h-auto @3xl:min-h-8 ${
        id === active
          ? "border-[#083759] bg-[#083759] text-white"
          : "border-black/70 text-black bg-my-bg hover:border-[#083759] hover:bg-white"
      }`}
    >
      {screens[id].label}
    </button>
  );

  return (
    <div className="@container font-futura-medium text-[#083759]">
      <div className="grid items-center gap-5 @3xl:grid-cols-[1.65fr_1fr] @3xl:gap-10">
        <div className="hidden @3xl:block" role="group" aria-label="App screen map">
          <p className="type-body mb-7">Select a screen to preview it on the phone.</p>
          <div className="grid grid-cols-3 gap-x-8">
            {onboarding.map((id, i) => (
              <div key={id} className="relative">
                {i > 0 && <span aria-hidden className="absolute right-full top-1/2 h-px w-8 bg-[#083759]/25" />}
                {node(id)}
              </div>
            ))}
          </div>

          <div className="mt-7 grid grid-cols-3 items-center gap-x-8 gap-y-4 border-t border-[#083759]/15 pt-7">
            <div className="relative row-span-6 flex h-full items-center">
              {node("menu")}
              <span aria-hidden className="absolute left-full top-1/2 h-px w-4 bg-[#083759]/25" />
              <span aria-hidden className="absolute -right-4 inset-y-5 w-px bg-[#083759]/25" />
            </div>
            {branches.map(([parent, child]) => (
              <Fragment key={parent}>
                <div className="relative col-start-2">
                  <span aria-hidden className="absolute right-full top-1/2 h-px w-4 bg-[#083759]/25" />
                  {node(parent)}
                </div>
                {child && (
                  <div className="relative col-start-3">
                    <span aria-hidden className="absolute right-full top-1/2 h-px w-8 bg-[#083759]/25" />
                    {node(child)}
                  </div>
                )}
              </Fragment>
            ))}
          </div>
        </div>

        <div className="grid gap-3 @3xl:hidden">
          <label className="flex items-center justify-between gap-2 border-b border-[#083759]/20 pb-2">
            <span className="type-eyebrow text-[#083759]">App screens</span>
            <select
              className="min-h-11 min-w-0 cursor-pointer bg-transparent px-2 text-base"
              value={active}
              onChange={(event) => setActive(event.target.value as Screen)}
            >
              {Object.entries(screens).map(([id, item]) => (
                <option key={id} value={id}>{item.label}</option>
              ))}
            </select>
          </label>
          <div role="group" aria-label="Path to Signal Light" className="grid grid-cols-3 gap-x-3">
            {lightPath.map((id, i) => (
              <div key={id} className="relative">
                {i > 0 && <span aria-hidden className="absolute right-full top-1/2 h-px w-3 bg-[#083759]/25" />}
                {node(id)}
              </div>
            ))}
          </div>
        </div>

        <figure className="flex min-w-0 flex-col items-center px-2 py-4">
          <div
            className="relative w-[clamp(174px,26svh,226px)] max-w-full rounded-[34px] border border-[#083759]/25 bg-white p-[7px] shadow-[0_16px_34px_-12px_rgba(8,55,89,.28)] @3xl:w-[clamp(210px,29svh,250px)]"
          >
            <div className="aspect-[390/844] overflow-hidden rounded-[27px] bg-white">
              <ResponsiveImage
                src={`/sl-hifi-${file}`}
                sizes="240px"
                alt={screen.alt}
                className="block h-full w-full object-contain"
              />
            </div>
            <span aria-hidden className="absolute top-[7px] left-1/2 h-[3.6%] w-[40%] -translate-x-1/2 rounded-b-xl bg-[#18212a]" />
          </div>
          <figcaption className="mt-6 text-center">
            <span className="type-eyebrow text-[#083759]" aria-live="polite" aria-atomic="true">
              {screen.label}{isLight && ` in ${colour.label.toLowerCase()}`}
            </span>
            <div className="mt-1 flex justify-center" role="group" aria-label="Preview colours for Kim’s Light">
              {colours.map((value) => (
                <button
                  key={value.label}
                  type="button"
                  aria-label={`Preview Kim’s Light in ${value.label.toLowerCase()}`}
                  aria-pressed={isLight && colour === value}
                  onClick={() => { setColour(value); setActive("light"); }}
                  className="group flex size-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2"
                >
                  <span
                    className={`size-5 rounded-full outline-offset-4 ${isLight && colour === value ? "outline outline-[#083759]" : "group-hover:outline group-hover:outline-[#083759]/40"}`}
                    style={{ backgroundColor: value.swatch }}
                  />
                </button>
              ))}
            </div>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
