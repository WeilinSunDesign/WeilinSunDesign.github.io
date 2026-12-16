import { useId, useState } from 'react'
import ResponsiveImage from './ResponsiveImage'

// The drawing and its HTML controls share the same floor plan coordinates.
const planWidth = 600
const planHeight = 744
const rooms = [
  {
    name: 'Living room',
    use: 'Everyday behaviour',
    note: 'How do people move from the front door to the sofa, and where do they pause along the way?',
    image: '/future-lab/living.webp',
    alt: 'Handwritten notes on a photo of the sofa, coffee table and entryway during installation.',
    x: 300, y: 16, width: 284, height: 384, labelX: 442, labelY: 298,
  },
  {
    name: 'Kitchen',
    use: 'Meal preparation',
    note: 'The overhead cabinets and extractor hood could block the camera’s view of the worktop. We needed to agree on camera placement with the installers.',
    image: '/future-lab/kitchen.webp',
    alt: 'The kitchen worktop and hob beneath the wall cabinets and extractor hood.',
    x: 96, y: 16, width: 204, height: 264, labelX: 198, labelY: 150,
  },
  {
    name: 'Bedroom',
    use: 'Light and temperature',
    note: 'The beds sit close to the window and air conditioner. Where could we measure the light and temperature someone experiences while resting?',
    image: '/future-lab/bedroom.webp',
    alt: 'Twin beds near a window and an air conditioner, with a handwritten note marking the wardrobe location.',
    x: 16, y: 400, width: 288, height: 260, labelX: 160, labelY: 530,
  },
  {
    name: 'Study',
    use: 'Desk work',
    note: 'How could we observe the shift from sitting at a desk to standing up and reaching for a shelf?',
    image: '/future-lab/study.webp',
    alt: 'A desk chair and wooden shelving beside the doorway to the study.',
    x: 304, y: 400, width: 280, height: 202, labelX: 412, labelY: 522,
  },
]

function FloorPlan({ selected }: { selected: (typeof rooms)[number] }) {
  return (
    <svg
      viewBox={`0 0 ${planWidth} ${planHeight}`}
      aria-hidden="true"
      className="block w-full"
      fill="none"
      stroke="currentColor"
    >
      <rect
        x={selected.x} y={selected.y} width={selected.width} height={selected.height}
        fill="#f1b93c" fillOpacity=".23" stroke="none"
      />
      <g strokeWidth="1.8" strokeLinejoin="round" opacity=".63">
        {/* Kitchen counters, sink and hob */}
        <path d="M96 246h46V64h158M142 64 96 16M142 190H96M160 16v48M276 16v48" />
        <rect x="106" y="79" width="28" height="46" rx="5" />
        <path d="M99 102h17m-6-4v8" />
        <rect x="184" y="24" width="68" height="32" rx="3" />
        <circle cx="201" cy="40" r="11" />
        <circle cx="235" cy="40" r="9" />

        {/* The entry, sofa, coffee table and TV console */}
        <rect x="482" y="22" width="95" height="31" />
        <path d="M482 53 529 22l48 31" />
        <rect x="317" y="111" width="59" height="132" rx="8" />
        <path d="M376 123h-45v108h45m-45-108v-12m0 120v12m0-84h45m-45 36h45" />
        <rect x="413" y="139" width="40" height="76" rx="7" />
        <circle cx="441" cy="154" r="6" />
        <rect x="545" y="110" width="32" height="134" />
        <path d="M558 131h5v92h-5zM552 162v30" />

        {/* Bathroom */}
        <path d="M102 280v120M16 280l86 120m0-120L16 400" opacity=".55" />
        <circle cx="59" cy="340" r="6" />
        <rect x="119" y="359" width="66" height="36" rx="3" />
        <ellipse cx="152" cy="375" rx="22" ry="11" />
        <path d="M152 383v10" />

        {/* Twin beds, bedside table and wardrobe */}
        {[415, 562].map(y => (
          <g key={y} transform={`translate(27 ${y})`}>
            <rect width="142" height="79" rx="3" />
            <rect x="7" y="13" width="29" height="53" rx="7" />
            <path d="M43 0v79m8-79v79M114 0l28 26" />
          </g>
        ))}
        <rect x="27" y="507" width="41" height="41" />
        <circle cx="47.5" cy="527.5" r="11" />
        <path d="M304 512h-46v142h46M258 583h46M304 512l-46 71 46 71" />

        {/* Desk, shelves and chair */}
        <path d="M419 400v34h115v-34m-77 0v34m39-34v34" />
        <rect x="535" y="440" width="42" height="140" />
        <path d="M567 475v70m-6-38h6m-17-13v32h6v-32z" />
        <rect x="486" y="488" width="42" height="44" rx="12" />
        <path d="M486 486q-14 24 0 48m5-54h32m-32 60h32" />

        {/* Balcony */}
        <circle cx="533" cy="665" r="27" />
        <path d="M533 665q-32 7-32-22 29-5 32 22 23-23 37 0-18 21-37 0-2 30-27 24-5-21 27-24Zm0 0q-12-32 12-36 14 22-12 36 28 3 18 25-18-1-18-25Z" />
      </g>

      {/* Hinges and door swings */}
      <g strokeWidth="2">
        <path d="M442 16v88M300 266h-80M220 298h-76M288 400v78M324 400v76" />
        <path
          d="M354 16a88 88 0 0 0 88 88M300 186a80 80 0 0 0-80 80M220 374a76 76 0 0 1-76-76M210 400a78 78 0 0 0 78 78M400 400a76 76 0 0 1-76 76"
          opacity=".6"
        />
      </g>

      {/* Windows and balcony doors */}
      <g strokeWidth="2">
        <path d="M92 82h8v110h-8zM92 137h8M57 656h154v8H57zM134 656v8M360 724h168v8H360zM444 724v8" />
        <path d="M350 597h102v5H350zM436 602h102v5H436z" />
      </g>

      <path
        strokeWidth="10"
        strokeLinecap="square"
        d="M96 77V16h253M447 16h137v712h-51M355 728h-51v-68h-88M52 660H16V280h80v-83"
      />
      <path
        strokeWidth="7"
        strokeLinecap="square"
        d="M300 16v166m0 88v10H96m124 0v14m0 84v22M16 400h190m86 0h28m84 0h180M304 400v260m0-58h42m196 0h42"
      />
      <g fill="currentColor" stroke="none" fontSize="21" textAnchor="middle" opacity=".68">
        <text x="161" y="341">Bath</text>
        <text x="409" y="672">Balcony</text>
      </g>
    </svg>
  )
}

export default function LivingLabPlan() {
  const [selected, setSelected] = useState(rooms[0])
  const detailId = useId()

  return (
    <div className="grid items-center gap-6 text-[#083759] font-futura-medium @2xl:grid-cols-2 @2xl:gap-8">
      <div className="mx-auto w-full max-w-[23rem] @2xl:max-w-[26rem]">
        <div
          className="relative [container-type:inline-size]"
          role="group"
          aria-label="Choose a room on the living lab floor plan"
        >
          <FloorPlan selected={selected} />
          {rooms.map(room => (
            <button
              type="button"
              key={room.name}
              aria-pressed={selected === room}
              aria-controls={detailId}
              onClick={() => setSelected(room)}
              className="group absolute cursor-pointer focus-visible:outline-none"
              style={{
                left: `${room.x / planWidth * 100}%`,
                top: `${room.y / planHeight * 100}%`,
                width: `${room.width / planWidth * 100}%`,
                height: `${room.height / planHeight * 100}%`,
              }}
            >
              <span
                className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border px-[.75em] py-[.5em] text-[clamp(12px,3.7cqw,17px)] leading-none transition-colors group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-[#083759] ${
                  selected === room
                    ? 'border-[#f1b93c] bg-[#f1b93c]'
                    : 'border-[#083759]/50 bg-[#f8f7f3] group-hover:border-[#083759] group-hover:bg-white'
                }`}
                style={{
                  left: `${(room.labelX - room.x) / room.width * 100}%`,
                  top: `${(room.labelY - room.y) / room.height * 100}%`,
                }}
              >
                <span className={`size-[.55em] rounded-full border border-current ${selected === room ? 'bg-current' : ''}`} />
                {room.name}
              </span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-center type-body-sm text-black/60">Select a room to see the site photo.</p>
      </div>

      <figure id={detailId} aria-live="polite" aria-atomic="true">
        <div className="aspect-[4/3] bg-[#083759]/5">
          <ResponsiveImage
            src={selected.image}
            alt={selected.alt}
            sizes="(max-width: 767px) 90vw, (min-width: 1250px) 600px, 48vw"
            className="h-full w-full object-cover"
          />
        </div>
        <figcaption className="mt-5 border-l-2 border-brand pl-[16px] py-[4px]">
          <p className="type-eyebrow mb-[6px]">{selected.use}</p>
          <p className="type-body-key mb-[6px]">{selected.name}</p>
          <p className="type-body">{selected.note}</p>
        </figcaption>
      </figure>
    </div>
  )
}
