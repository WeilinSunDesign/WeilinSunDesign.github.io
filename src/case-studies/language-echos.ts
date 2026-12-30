export const navSections = [
  { id: "s-research", label: "01 — The question", title: "A reason to talk in Chinese" },
  { id: "s-experience", label: "02 — One book", title: "One book, two readers" },
  { id: "s-collection", label: "03 — The collection", title: "What the next reader finds" },
  { id: "s-fieldwork", label: "04 — Another way in", title: "The workshop could come first" },
  { id: "s-trial", label: "05 — A first trial", title: "One book, two visits" },
] as const;

export const heroTags = ["Service design", "Design futures", "Language preservation"];

// The passages are adapted from the English retellings in the reading prototype.
// Notes and questions illustrate the proposal. They are not research quotations.
export const scenes = [
  {
    number: "01", title: "The northern sea",
    alt: "An empty wooden pier facing open water between cliffs.",
    passage: "In the northern sea lives Kun, a fish so vast that no one can tell how many thousands of li it measures. The fish becomes a bird called Peng. Its wings spread like clouds reaching to the horizon.",
    note: "When I moved to London, my grandmother kept asking how far away I was. I could tell her the flight time. I couldn’t tell her the distance.",
    reply: "My family measures distance by whether we can sit down to dinner together.",
    question: "How would you describe the distance from home without using a number?",
  },
  {
    number: "03", title: "Water and boats",
    alt: "A wooden boat moored in the shallows beside a jetty.",
    passage: "Pour a cup of water into a hollow in the floor. A blade of grass floats like a boat, but the cup itself runs aground. A great ship needs deep water.",
    note: "I speak Chinese easily in my aunt’s kitchen. In a room full of strangers I can barely finish a sentence.",
    reply: "In my family it’s the other way round. A stranger lets me finish. My aunt guesses the word before I can get it out.",
    question: "What makes a place deep enough to carry a conversation?",
  },
  {
    number: "06", title: "Great and small",
    alt: "A pagoda rising through clouds above a group of forested islands.",
    passage: "Peng, its back as broad as Mount Tai, rises through the clouds and heads south. A little quail laughs. It springs up a few yards and settles among the weeds. For this bird, that is the very height of flight.",
    note: "The quail makes me think of my first trip across London alone. Three stops on the bus felt like a long way.",
    reply: "I used to think the quail was foolish. Now I wonder what the big bird misses from so high up.",
    question: "Tell the same journey twice, once from the ground and once from the air. What disappears?",
  },
  {
    number: "12", title: "The useless tree",
    alt: "A gnarled tree with a wide canopy above the clouds.",
    passage: "Huizi describes a great tree with a knotted trunk and crooked branches. Carpenters pass without a glance. Why not plant it on a boundless plain, asks Zhuangzi? Wander beside it, then lie down in its shade.",
    note: "When I told my dad I wanted to study drawing, he asked what use it would be. I still don’t know how to answer him.",
    reply: "I thought of the people resting under the tree. Would they call it useless?",
    question: "If we defend the tree because it gives us shade, are we still asking it to prove its worth?",
  },
];

export const lendingRules = [
  ["Borrowing", "A reader can take a book, pick up a question from a previous reader, or simply read in private. Returning a book never requires a contribution."],
  ["Contributing", "A note starts out private. Its author can share words, a drawing or a recording with the next reader, in the language they feel ready to use."],
  ["Responding", "A reply stays with the passage. The author of the first note can choose to collect it on their next visit without sharing contact details."],
  ["Curating", "A librarian brings different readings of the same line together. A visiting specialist can offer context while readers keep their own interpretations."],
  ["Meeting", "The library invites people who want to continue a discussion to a workshop. Someone can also join through a festival, performance or language class."],
  ["Keeping", "Sharing a note for one exchange and keeping it in the collection require separate choices. Contributors approve the group’s work, choose how they are credited and can withdraw their words."],
] as const;

export const archive = [
  ["scenario", "London in 2050"],
  ["journey-1", "Reader journey · Choosing and reading"],
  ["journey-2", "Reader journey · From notes to a meeting"],
  ["system", "Library service map"],
  ["roadmap-1", "2024–2035 · Prototyping with London libraries"],
  ["roadmap-2", "2035–2045 · Connecting community branches"],
  ["roadmap-3", "2045–2050 · Studying language use over time"],
] as const;
