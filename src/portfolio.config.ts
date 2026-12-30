// ─────────────────────────────────────────────────────────────────────────────
// PORTFOLIO CONFIG — edit this file to customise the entire site
// ─────────────────────────────────────────────────────────────────────────────
//
// This is the single source of truth for all content.
// Design, layout and component code are untouched — only this file changes.
//
// pageType:
//   "custom"  — has a hand-crafted .tsx case study (see src/swiftfood.tsx etc.)
//   "generic" — uses CaseStudyPage.tsx + a content file in src/case-studies/
//   null      — no detail page yet (shows a WIP toast on click)
// ─────────────────────────────────────────────────────────────────────────────

// ── Personal info ─────────────────────────────────────────────────────────────

export const personal = {
  name: "Weilin Sun",
  title: "Product Designer",       // used as page/tab title
  location: "London/ Remote",
  badges: [
    "London/ Remote",
    "MDes Design Futures @RCA",
    "Tsinghua Future Lab",
  ],
  yearStart: 2021,
  yearEnd: 2026,
  bio: [
    "I'm a Product Designer with a background in UX research, AI-assisted product design and interdisciplinary collaboration. My work focuses on transforming complex technologies into intuitive digital experiences through user research, systems thinking and rapid prototyping. From AI-powered products to public services, I enjoy designing solutions that are both technically feasible and genuinely valuable to people.",
  ],
  links: [
    { label: "Linkedin", href: "https://www.linkedin.com/in/weilin-sun-429701291/" },
    { label: "Email",    href: "mailto:sunweilin3399@gmail.com" },
    { label: "Resume",   href: "/#/about#cv" },
  ],
};

// ── About page ────────────────────────────────────────────────────────────────

export const about = {
  photo: "/me.webp",
  headline: "Making the invisible tangible.",
  bio: [
    "Hi, I'm Weilin — a multidisciplinary Product Designer driven by empathy, systems thinking, and curiosity about the future.",
    "My practice explores the relationships between people, technology, and the systems we inhabit. I am interested in making invisible relationships tangible, translating complexity into intuitive experiences, and creating systems that give people greater agency.",
    "With a background spanning furniture design, Human–Computer Interaction research, Design Futures, and digital product development, I bring a cross-disciplinary perspective to both emerging technologies and real-world challenges.",
    "I believe design is not simply about solving problems, but about understanding the conditions that create them — and imagining how they could be different."
  ],
  journey: {
    title: "My Journey — From Wood to Code",
    opening: "My journey as a designer began with wood, materials, and craftsmanship.",
    stages: [
      {
        title: "Understanding Materials",
        place: "Beijing Forestry University",
        paragraphs: [
          "Studying Furniture Design taught me to understand design through its physicality — how materials behave, how structures connect, and how people interact with the objects and spaces around them.",
          "From traditional craftsmanship and mortise-and-tenon joints to industrial design and physical prototyping, working with my hands gave me an appreciation for the relationship between material, form, function, and human experience."
        ]
      },
      {
        title: "Understanding Human Behaviour",
        place: "Future Laboratory, Tsinghua University",
        paragraphs: [
          "My curiosity gradually moved beyond the objects themselves towards the people who interacted with them.",
          "At the Future Laboratory at Tsinghua University, I began exploring Human–Computer Interaction, affective computing, and intelligent living environments. Through research into human behaviour, emotion recognition, and multimodal interaction, I became fascinated by how technology could make invisible aspects of human experience perceptible.",
          "This experience introduced me to a different understanding of design: objects and technologies are not merely functional artefacts, but also mediators of human relationships."
        ]
      },
      {
        title: "Understanding Systems",
        place: "Royal College of Art",
        paragraphs: [
          "This curiosity led me to pursue a Master's in Design Futures at the Royal College of Art, where my understanding of design expanded from objects and interactions to cultures, societies, and complex systems.",
          "I explored questions surrounding cultural identity, language preservation, environmental challenges, and alternative futures. Rather than treating problems as isolated events, I learned to examine the wider structures, relationships, and uncertainties that shape them.",
          "It was also at the RCA that I began to articulate empathy as a core value of my design practice."
        ]
      },
      {
        title: "Designing for Reality",
        place: "Founding Product Designer, Swiftfood",
        paragraphs: [
          "After graduating, I brought these perspectives into the commercial world as a founding product designer at a technology startup.",
          "Working across a multi-sided platform involving consumers, merchants, delivery partners, and businesses, I experienced the complexities of bringing a product from concept to launch.",
          "Collaborating closely with engineers, navigating technical and business constraints, and translating complex requirements into functional digital experiences taught me how to bridge research, imagination, and practical implementation.",
          "This experience strengthened my belief that meaningful design must balance human needs, business realities, and technological possibilities."
        ]
      },
      {
        title: "Exploring New Possibilities",
        place: "My Ongoing Practice",
        paragraphs: [
          "Today, as artificial intelligence opens up new possibilities for design, I find myself revisiting many of the questions that have shaped my practice over the years — with new tools, a broader perspective, and a greater ability to turn ideas into reality.",
          "I see my journey not as a transition between separate design disciplines, but as a continuous expansion of what I understand design to be."
        ]
      }
    ],
    path: [
      "Material",
      "Object",
      "Interaction",
      "Relationship",
      "System",
      "Future"
    ],
    reflection: "Although the media I work with have evolved, from wood to code, the curiosity behind my work remains the same:",
    question: "How can design help us better understand ourselves, one another, and the world we inhabit?"
  },
  ethos: {
    title: "My Design Ethos",
    heading: "Empathy beyond the individual.",
    paragraphs: [
      "Empathy is at the heart of my design practice. But to me, empathy is not limited to understanding an individual's feelings or immediate needs. It also means understanding the relationships, environments, and systems that shape their experiences.",
      "I see design as a medium for understanding and reshaping these relationships. Across my work, I explore how invisible forces — emotions, cultural identities, social structures, and complex interdependencies — can be translated into tangible, understandable, and actionable experiences.",
      "Rather than simply asking people to adapt to existing systems, I am interested in questioning how those systems could evolve to better support them.",
      "I believe design should not simply make things easier to use. It should give people greater agency to understand, navigate, and shape the world around them."
    ]
  },
  principles: {
    title: "My Design Principles",
    items: [
      {
        title: "Empathy beyond the individual.",
        text: "Understanding people means understanding the systems that shape their experiences. I look beyond immediate needs to explore the underlying conditions, relationships, and structures that influence people's lives."
      },
      {
        title: "See connections, not isolated problems.",
        text: "I approach complexity through systems thinking, looking beyond individual touchpoints to understand interdependencies, competing needs, and the bigger picture."
      },
      {
        title: "Make the invisible tangible.",
        text: "I translate abstract needs, hidden relationships, and complex information into experiences that people can perceive, understand, and interact with."
      },
      {
        title: "Design for human agency.",
        text: "I believe design should empower people to make informed choices, express their needs, and actively participate in shaping their own experiences."
      },
      {
        title: "Technology is a medium, not a destination.",
        text: "I am not defined by a particular design medium or technology. Whether working with physical materials, digital interfaces, or intelligent systems, I choose the tools that best serve the questions I am exploring."
      },
      {
        title: "Think beyond the present.",
        text: "Design is not only a response to existing conditions, but also a way of questioning them. I consider the long-term implications of what we create today and explore alternative possibilities for the future."
      }
    ]
  },
  exploring: {
    title: "What I'm Exploring Now",
    heading: "Designing in an age of intelligence.",
    paragraphs: [
      "I am currently exploring how emerging technologies, particularly artificial intelligence, are reshaping the possibilities of design.",
      "What excites me about AI is not simply its ability to automate tasks or accelerate the design process, but its potential to enable new forms of interaction, understanding, and collaboration.",
      "Many of the questions I explored in my earlier work — emotional communication, intelligent environments, cultural preservation, collective decision-making, and human relationships — can now be revisited through technologies that were previously difficult to implement.",
      "I am interested in bridging speculative thinking and practical experimentation, transforming ideas that once existed as research, scenarios, and conceptual prototypes into experiences that people can actually interact with.",
      "My current explorations sit at the intersection of:"
    ],
    topics: [
      "Human–AI Interaction",
      "Intelligent Systems",
      "Computational Design",
      "Digital Product Design",
      "Design Futures"
    ],
    conclusion: "As technology becomes increasingly embedded in our everyday lives, I believe the role of a designer is not only to explore what technology can do, but also to question what it should do, who it serves, and what kinds of futures it enables."
  },
  closing: "Empathy for people. Curiosity about systems. Design for change.",
  skills: [
    { category: "Design",      items: ["UX Research", "Wireframing", "Prototyping", "User Testing", "Information Architecture"] },
    { category: "Tools",       items: ["Figma", "Adobe XD", "Illustrator", "Photoshop", "Miro"] },
    { category: "Development", items: ["HTML", "CSS", "React", "TypeScript"] },
    { category: "Methods",     items: ["Design Thinking", "Agile", "Speculative Design", "Systems Thinking"] },
  ],
};

// ── Homepage nav menu ─────────────────────────────────────────────────────────

export const homeNav = [
  { id: "01", label: "UX/UI Projects",    target: "/projects#ux-ui-projects"  },
  { id: "02", label: "Creative Computing", target: "/projects#creative-coding" },
  { id: "03", label: "Other Projects",    target: "/projects#other-projects"  },
  { id: "04", label: "About me",          target: "/about"                    },
];

// ── Project grid sections (order controls display order) ──────────────────────

export const projectSections = [
  { id: "ux-ui-projects",  title: "UX/UI Projects"   },
  { id: "creative-coding", title: "Creative Computing" },
  { id: "other-projects",  title: "Other Projects"   },
];

// ── Projects ──────────────────────────────────────────────────────────────────

export type PageType = "custom" | "generic" | null;

export interface Project {
  slug: string;
  title: string;
  coverImage: string;
  year: string;
  chips: string[];
  section: string;
  pageType: PageType;
}

export const projects: Project[] = [
  // ── UX / UI ──────────────────────────────────────────────────────────────
  {
    slug: "swiftfood",
    title: "Multi-sided Marketplace Platform for Food Delivery",
    coverImage: "/swiftfood.webp",
    year: "2025",
    chips: ["Marketplace UX", "B2C/B2B", "Multi-sided Platform"],
    section: "ux-ui-projects",
    pageType: "custom",
  },
  {
    slug: "affectivecomputing",
    title: "Affective Computing in Smart Living Environments",
    coverImage: "/future-lab/living-lab-orbit.png",
    year: "2020–21",
    chips: ["Tsinghua Future Lab", "HCI Research", "Interaction Design", "ACII 2021"],
    section: "ux-ui-projects",
    pageType: "custom",
  },
  {
    slug: "healthtech",
    title: "Building an AI-driven nutrition platform for gestational diabetes management",
    coverImage: "/healthtech.webp",
    year: "2024",
    chips: ["HealthTech", "AI Product", "Startup Concept"],
    section: "ux-ui-projects",
    pageType: "custom",
  },
  {
    slug: "cardgame",
    title: "Culture Meme Master — Designing for Cross-Cultural Connection through Play",
    coverImage: "/cmm-intro.webp",
    year: "2023",
    chips: ["Experience Design", "Behavioural Design", "Service Design"],
    section: "ux-ui-projects",
    pageType: "generic",
  },
  {
    slug: "volunteer",
    title: "AR Future Volunteer System Design",
    coverImage: "/volunteer.webp",
    year: "2024",
    chips: ["AR", "Service Design", "Future Scenario"],
    section: "ux-ui-projects",
    pageType: "custom",
  },
  {
    slug: "vrlibrary",
    title: "Language Echos — A Community Library for 2050",
    coverImage: "/vrlibrary.webp",
    year: "2024",
    chips: ["Service Design", "Language Preservation", "Design Futures"],
    section: "ux-ui-projects",
    pageType: "custom",
  },
  // ── Creative Coding ───────────────────────────────────────────────────────
  {
    slug: "movement",
    title: "MOVEMENT — Traces of Existence",
    coverImage: "/movement/cover.webp",
    year: "2023",
    chips: ["Generative Art", "Creative Coding", "Computer Vision", "Body Interaction"],
    section: "creative-coding",
    pageType: "custom",
  },
  {
    slug: "feng-shui",
    title: "Kankan — Cyber Feng Shui Advisor",
    coverImage: "/geom/kankan-plan-ink.webp",
    year: "2026",
    chips: ["Creative Computing", "Spatial Interaction", "Conversational AI"],
    section: "creative-coding",
    pageType: "generic",
  },
  {
    slug: "vibe-coding-portfolio",
    title: "Building This Portfolio: A Design-First Vibe Coding Workflow",
    coverImage: "/portfolio-build.webp",
    year: "2026",
    chips: ["Vibe Coding", "AI-Assisted Dev", "React", "Claude Code"],
    section: "creative-coding",
    pageType: "custom",
  },
  {
    slug: "foldable-robot",
    title: "OrigamiBoticsKit — Foldable Robot",
    coverImage: "/foldablerobot.webp",
    year: "2024",
    chips: ["Physical Computing", "Robotics", "Prototype"],
    section: "creative-coding",
    pageType: "generic",
  },
  // ── Other ─────────────────────────────────────────────────────────────────
  {
    slug: "family",
    title: "The Family — Modular Parent–Child Furniture",
    coverImage: "/family/cover.webp",
    year: "2021",
    chips: ["Furniture Design", "Mortise and Tenon", "Model Making"],
    section: "other-projects",
    pageType: "custom",
  },
  {
    slug: "irrigation",
    title: "Irrigation — A Shared Water Treatment System",
    coverImage: "/irrigation/cover.webp",
    year: "2023",
    chips: ["Systems Design", "Bioremediation", "Agriculture"],
    section: "other-projects",
    pageType: "custom",
  },
  {
    slug: "bloom-bell",
    title: "Bloom Bell — A Model Boat for Water Monitoring",
    coverImage: "/bloom-bell/cover.webp",
    year: "2023",
    chips: ["Industrial Design", "Interaction Design", "Arduino"],
    section: "creative-coding",
    pageType: "custom",
  },
];

// ── Homepage carousel ─────────────────────────────────────────────────────────
// Subset of project images shown in the homepage slideshow.

export const carouselImages = [
  { img: "./swiftfood.webp",     title: "Multi-Sided B2B2C Catering Platform",              slug: "swiftfood"     },
  { img: "./healthtech.webp",    title: "AI Nutrition for GDM Care",                        slug: "healthtech"    },
  { img: "./volunteer.webp",     title: "AR Future Volunteer System",                       slug: "volunteer"     },
  { img: "./vrlibrary.webp",     title: "Language Echos — Community Library",                 slug: "vrlibrary"     },
  { img: "./cmm-intro.webp",     title: "Culture Meme Master",                              slug: "cardgame"      },
  { img: "./foldablerobot.webp", title: "OrigamiBoticsKit — Foldable Robot",                 slug: "foldable-robot" },
];
