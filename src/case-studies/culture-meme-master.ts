import type { CaseStudyContent } from "./types";

const content: CaseStudyContent = {
  title: "Culture Meme Master",
  heroBackground: "cmm-intro.webp",
  heroTags: ["Game Design", "Service Design", "Cross-Cultural Exchange"],
  intro: [
    { label: "Overview:", value: "A tabletop game that gives international students a reason to start talking, with a campus service concept that gives them a reason to meet again." },
    { label: "My Role:", value: "Workshop synthesis, game mechanics and playtesting, service blueprint, and ethical safeguards" },
    { label: "Team:", value: "Feng Pan, Weilin Sun, Trisha Mehta, Peiyun Wu, and Min Zhou" },
    { label: "Year:", value: "2023" },
  ],
  sections: [
    {
      id: "s-campus",
      navLabel: "01 — Meeting on campus",
      heading: "01 — Meeting on campus",
      blocks: [
        {
          type: "paragraph-key",
          text: "A welcome session gives new students information about campus. How could it also give them a reason to talk to each other?",
        },
        {
          type: "paragraph",
          text: "Our team explored social isolation among international students in the UK, with a particular focus on Asian students. We designed an in-person game where a turn gives players a shared topic and a natural opening to ask a question, tell a story, or compare experiences.",
        },
        {
          type: "image",
          src: "cmm-playtest.webp",
          caption: "An in-person session with the printed cards and scoring tokens.",
        },
        {
          type: "subhead",
          text: "My contribution",
        },
        {
          type: "paragraph",
          text: "I translated the workshop findings into design priorities, iterated the rules through 12 documented tests, and mapped the service and its ethical risks. My teammates led card content development, the country colour frames, and the visual identity.",
        },
      ],
    },
    {
      id: "s-cards",
      navLabel: "02 — From stories to cards",
      heading: "02 — From stories to cards",
      blocks: [
        {
          type: "paragraph",
          text: "In a support-group workshop, students talked about stereotypes and culture shock. In a cultural-sharing workshop, they shared things they valued in their own cultures. Together, the sessions identified a barrier the game could address directly: students often lacked an obvious topic in common.",
        },
        {
          type: "image",
          src: "cmm-workshops.webp",
          caption: "The workshop synthesis connects barriers to examples of Cultural and Lingo Cards.",
        },
        {
          type: "paragraph",
          text: "The team turned workshop prompts into two kinds of cards. Cultural Cards featured subjects participants took pride in, such as food, art, and landmarks. Lingo Cards used jokes about customs and everyday habits to open up a conversation about familiar assumptions.",
        },
        {
          type: "paragraph",
          text: "Early cards relied on pictures, which were hard to interpret if a player did not recognise the reference. The team added short labels and made the Cultural Card artwork replaceable, so new contributions could fit the same card format.",
        },
        {
          type: "image",
          src: "cmm-card-iterations.webp",
          caption: "The card iteration adds context to an unfamiliar landmark and shows how two contributions can use the same frame.",
        },
      ],
    },
    {
      id: "s-play",
      navLabel: "03 — Around the table",
      heading: "03 — Around the table",
      blocks: [
        {
          type: "paragraph-key",
          text: "Each turn brings a cultural prompt into play and can affect another player's score, giving both people a reason to engage with the card.",
        },
        {
          type: "paragraph",
          text: "In the documented rules, each player begins with three cards and three points. Players pass one unwanted card clockwise before the first turn, then draw and play one card on their turn. The country label and score symbol tell players who is affected and how the score can change. A rules card keeps the starting setup and end conditions at the table.",
        },
        {
          type: "decision",
          text: "The points give players a reason to pay attention to each other's turns. During playtesting, it was the cultural references and jokes that people picked up and talked about afterwards.",
        },
      ],
    },
    {
      id: "s-iteration",
      navLabel: "04 — Twelve rounds",
      heading: "04 — Twelve rounds of playtesting",
      blocks: [
        {
          type: "subhead",
          text: "Early exits and runaway scores",
        },
        {
          type: "paragraph",
          text: "Players dropped out early in the first test. We introduced a three-point starting score and tested a missed turn in place of a point deduction when a player drew a stereotype card about their own country. Later, drawing two Cultural Cards about one's own country in succession could end a game too quickly, so we cut that bonus from two points to one.",
        },
        {
          type: "subhead",
          text: "The end condition mattered more than the target score",
        },
        {
          type: "paragraph",
          text: "Test 8 used the full deck and was decided in the last round. The three-player variant then lost variety late in the game. In the five-player variant, eight points produced a long endgame, while seven points encouraged players to repeat the same blocking move.",
        },
        {
          type: "decision",
          text: "In the five-player Test 12, we kept the eight-point target and ended play once any two players had finished, including eliminations at zero. This run lasted just over ten minutes.",
        },
        {
          type: "image",
          src: "cmm-prototype.webp",
          caption: "Printed prototypes, country card sets, and scoring tokens from the group presentation.",
        },
      ],
    },
    {
      id: "s-follow-up",
      navLabel: "05 — After the game",
      heading: "05 — After the game",
      blocks: [
        {
          type: "paragraph-key",
          text: "The card that starts a conversation can also suggest a reason to meet again.",
        },
        {
          type: "paragraph",
          text: "We proposed activities tied to the cards players had just used. A food card could lead to cooking together, a craft card to a workshop, or an art card to a gallery visit. In the Culture + Labs blueprint, I mapped how students would find a session, play with a host, join a follow-up activity, and leave feedback. The blueprint also showed what campus organisers and student groups would need to coordinate.",
        },
        {
          type: "image",
          src: "cmm-follow-up-activities.webp",
          caption: "Proposed activities pair landscape, craft, art, and food cards with a reason to meet again.",
        },
        {
          type: "image",
          src: "cmm-blueprint.webp",
          caption: "The service blueprint connects registration, hosted gameplay, follow-up activities, and feedback.",
        },
        {
          type: "subhead",
          text: "Safeguards for hosted sessions",
        },
        {
          type: "paragraph",
          text: "We proposed reviewing sensitive cards in workshops, rotating the deck, and inviting independent reviewers to check how cultures were represented. During play, a host would be able to intervene or stop the game if someone used harmful language.",
        },
      ],
    },
    {
      id: "s-evidence",
      navLabel: "06 — What we learned",
      heading: "06 — What we learned",
      blocks: [
        {
          type: "paragraph",
          text: "The prototype and the 12 tests gave us evidence about rule clarity and pacing. Players said the rules were easy to understand and that sessions could play out differently. The proposed campus service would need a separate pilot to see whether people actually meet again.",
        },
        {
          type: "paragraph",
          text: "I would use that pilot to observe which cards start conversations, where hosts need to intervene, and whether players choose to join an activity with someone they met at the table.",
        },
      ],
    },
  ],
};

export default content;
