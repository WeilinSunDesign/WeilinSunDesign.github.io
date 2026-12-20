import { ArrowLeftRight, ArrowRight, AudioLines, BookOpen, Box, Building2, BusFront, Database, Gamepad2, Hand, HeartPulse, House, Lamp, MapPin, Monitor, Network, PersonStanding, PencilRuler, Radio, ScanFace, SlidersHorizontal, Smartphone, SquareActivity, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import "./LivingLabResearch.css";

const cases = [
  {
    site: "Malmö University", name: "The city as a living lab", scale: "City",
    icons: [BusFront, Radio, Smartphone], path: ["Bus", "Bluetooth", "Phone"],
    setting: "A university city of around 300,000 residents. A bus journey became a setting for studying everyday technology use.",
    method: "Bluetooth transmitters on buses could deliver media to passengers’ phones. The transport network itself became part of the experiment.",
  },
  {
    site: "Aarhus University · Computer Science", name: "Student residences", scale: "Housing community",
    icons: [Building2, SquareActivity, Gamepad2], path: ["Apartments", "Meters", "Game"],
    setting: "159 apartments housing more than 200 students.",
    method: "A game responded to residents’ actual electricity and water use. Other sensors recorded temperature, CO₂ levels and relative humidity.",
  },
  {
    site: "MIT", name: "PlaceLab", scale: "Apartment",
    icons: [House, Database, Users], path: ["Home", "Record", "Review"],
    setting: "A furnished apartment of about 1,000 sq ft, occupied by one person or a couple for days or weeks.",
    method: "Cameras and sensors recorded activity, air quality, appliance use, water use and temperature. Participants could label observations and omit data before sharing.",
  },
];

const priorities = [
  ["Connect the home systems", "Bring environmental monitoring, interaction with objects and activity recognition into one system so that devices can respond to the same event."],
  ["Develop sensing in the lab", "Explore sensors for posture, expression, voice, smell and behaviour. Read signals together to give an observation context."],
  ["Learn from routines", "Use observations over time to study residents’ preferences and explore how a home might adapt without repeated manual adjustments."],
  ["Design around residents", "Fit equipment into the home and revise the interaction in response to the people who live with it."],
];

export function TechnicalResearch() {
  return <div className="lab-research">
    <div className="lab-spread">
      <h3>Literature review</h3>
      <div>
        <p className="type-body">Our team reviewed work on how everyday environments can support research into human affect. The original review recorded the following scope.</p>
        <dl className="lab-counts"><div><dt>Literature sources</dt><dd>500+</dd></div><div><dt>Living labs</dt><dd>15</dd></div></dl>
        <ul className="lab-topics">{["Affective computing", "Affective databases", "Smart homes", "Olfactory research", "Sensor-based living labs"].map(topic => <li key={topic}>{topic}</li>)}</ul>
      </div>
    </div>
    <div className="lab-spread lab-rule">
      <h3>Three research settings</h3>
      <p className="type-body">Changing the scale changes what a researcher can observe. These three cases from the review range from a passenger’s brief encounter on a bus to several weeks of domestic life.</p>
    </div>
    <div className="lab-cases">{cases.map(({site, name, scale, icons, path, setting, method}) =>
      <article key={site}>
        <p className="lab-overline">{scale}</p>
        <h4>{name}</h4><p className="lab-source">{site}</p>
        <ol className="lab-case-path">{icons.map((Icon, i) => <li key={path[i]}><Icon aria-hidden="true"/><span>{path[i]}</span></li>)}</ol>
        <p>{setting}</p><p>{method}</p>
      </article>)}</div>
    <div className="lab-spread lab-rule">
      <div><h3>Directions for the Beijing lab</h3><p className="type-body mt-3">The proposal translated this review into four design priorities for the apartment.</p></div>
      <dl className="lab-priorities">{priorities.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
    </div>
  </div>;
}

const stages: [string, LucideIcon][] = [
  ["Research", BookOpen], ["Site selection", MapPin], ["System testing", SlidersHorizontal],
  ["Interior construction", PencilRuler], ["Data environment", Database], ["System operation", Radio],
];

export function DesignFramework() {
  return <div className="lab-research">
    <div className="lab-spread">
      <div><h3>Design purpose</h3><p className="type-body mt-3">A resident acts on an object, the object changes the room, and the room shapes what the resident does next. The team wanted to study affect within that everyday exchange.</p></div>
      <figure className="lab-loop">
        <svg viewBox="0 0 420 175" role="img" aria-label="Environment, connected object and resident each influence the other two.">
          <defs><marker id="lab-purpose-tip" orient="auto-start-reverse" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5"><path d="M0 0 8 4 0 8z" fill="currentColor"/></marker></defs>
          <g fill="none" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#lab-purpose-tip)" markerStart="url(#lab-purpose-tip)">
            <path d="M86 88H170"/><path d="M249 88H334"/><path d="M55 53C110 -5 309 -5 365 53"/>
          </g>
          {([[55,House,"Environment"],[210,Box,"Connected object"],[365,PersonStanding,"Resident"]] as [number,LucideIcon,string][]).map(([x,Icon,label]) =>
            <g key={label}><circle cx={x} cy="88" r="30" fill="#f6e3ab"/><Icon x={x-15} y="73" width="30" height="30" strokeWidth={1.5}/><text x={x} y="143" textAnchor="middle">{label}</text></g>)}
        </svg>
        <figcaption>A domestic interaction has three points of reference.</figcaption>
      </figure>
    </div>
    <div className="lab-spread lab-rule">
      <div><h3>Data framework</h3><p className="type-body mt-3">Video, voice and other inputs provide observable features. Classifying and annotating these features would build a database for studying affect in context.</p></div>
      <div className="lab-data">
        <div className="lab-exchange"><span><House/>Living lab</span><ArrowLeftRight aria-label="exchanges data and feedback with"/><span><Monitor/>Affective computing</span></div>
        <p>Everyday interaction · observation and feedback</p>
        <ul>{([[AudioLines,"Speech and voice"],[ScanFace,"Facial expression"],[Hand,"Gesture and posture"],[HeartPulse,"Health data"]] as [LucideIcon,string][]).map(([Icon,label]) => <li key={label}><Icon/>{label}</li>)}</ul>
      </div>
    </div>
    <div className="lab-rule"><h3>Design progress</h3>
      <ol className="lab-stages">{stages.map(([label, Icon]) => <li key={label}><span><Icon/></span>{label}</li>)}</ol>
    </div>
    <div className="lab-spread lab-rule">
      <div><h3>Two forms of expression</h3><p className="type-body mt-3">The research framework proposed two ways to return information to a resident. An interface could show it on a screen, or an object could express it in the room.</p></div>
      <figure className="lab-terminals">
        <div><Network/><span>Living room system</span></div><ArrowRight/>
        <div><Monitor/><span>Affective computing</span></div><ArrowRight/>
        <div className="lab-outputs"><span><Smartphone/>Visual interface</span><span><Lamp/>Physical object</span></div>
        <figcaption>Both channels support emotional expression. This distinction later informed my independent lamp and app concept.</figcaption>
      </figure>
    </div>
  </div>;
}
