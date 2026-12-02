import type { CaseStudyContent } from "./types";

const content: CaseStudyContent = {
  title: "Culture Meme Master",
  heroBackground: "cmm-intro.webp",
  heroTags: ["Game Design", "Service Design", "Cross-Cultural Exchange"],
  intro: [
    { label: "Overview:", value: "A multiplayer card game and campus service concept designed to help international students start conversations across cultures." },
    { label: "My Role:", value: "Research synthesis, game mechanics and playtesting, service blueprint, and ethical safeguards" },
    { label: "Team:", value: "Feng Pan, Weilin Sun, Trisha Mehta, Peiyun Wu, and Min Zhou" },
    { label: "Year:", value: "2023" },
  ],
  sections: [
    {
      id: "s-overview",
      navLabel: "01 — Overview",
      heading: "01 — Overview",
      blocks: [
        { type: "paragraph-key", text: "How might a face-to-face card game help international students find something to talk about with people they have just met?" },
        { type: "paragraph", text: "We explored how university orientation could help international students in the UK build social connections. Culture Meme Master uses cultural references, humour, and a shared game to give students an easy way into conversation. We also proposed follow-up activities so people could meet again after a session." },
        { type: "image", src: "cmm-intro.webp", caption: "Culture Meme Master project artwork." },
        { type: "subhead", text: "My contribution" },
        { type: "paragraph", text: "I synthesised the workshops, iterated the game rules across 12 documented tests, and mapped the service and its ethical risks. Teammates led card content development, the country colour frames, and the visual identity." },
      ],
    },
    {
      id: "s-research",
      navLabel: "02 — Research",
      heading: "02 — Research",
      blocks: [
        { type: "paragraph", text: "A support-group workshop surfaced stereotypes and culture shock as barriers to connecting. A cultural-sharing workshop highlighted another practical barrier: students did not always have an obvious topic in common. We used examples shared by participants to identify material that could prompt conversation at the table." },
        { type: "image", src: "cmm-workshops.webp", caption: "Co-creation workshop synthesis, from barriers to examples of card content." },
        { type: "paragraph", text: "Cultural Cards drew on things participants valued or felt proud of in their cultures. Lingo Cards used humour around customs, food, and everyday behaviour. Sourcing ideas from participants helped us ground the cards in their experiences and made review of sensitive content part of the design." },
      ],
    },
    {
      id: "s-decisions",
      navLabel: "03 — Key Decisions",
      heading: "03 — Key Decisions",
      blocks: [
        { type: "subhead", text: "Use early playtests to fix pacing and fairness" },
        { type: "paragraph", text: "In the first test, players dropped out quickly. We introduced a three-point starting score and changed the penalty for drawing a stereotype card about your own country from losing points to missing a turn. Later tests showed that a two-point bonus for drawing a Cultural Card about your own country could end the game too quickly, so we reduced it to one point." },
        { type: "image", src: "cmm-playtest.webp", caption: "Players try the printed cards and scoring tokens during a tabletop session." },
        { type: "subhead", text: "Adjust the end condition for larger groups" },
        { type: "paragraph", text: "The three-player variant had fewer tactical options late in the game. In five-player tests, an eight-point threshold produced a long endgame, while seven points pushed players toward similar blocking moves. In Test 12, the session ended once any two players had finished, whether they reached the winning score or were eliminated." },
        { type: "decision", text: "Keep the rules simple enough that the table has room for jokes, questions, and stories. The conversations players started during testing shaped the proposed follow-up activities." },
        { type: "subhead", text: "Design the service and safeguards around the game" },
        { type: "paragraph", text: "I mapped the Culture + Labs service from sign-up and hosted play through follow-up activities and feedback. We proposed workshop review and rotation of sensitive cards, review by people outside the immediate design group, and a moderator who could respond to harmful behaviour at the table." },
        { type: "image", src: "cmm-blueprint.webp", caption: "Service blueprint showing participant actions, visible hosting work, backstage coordination, and supporting processes." },
      ],
    },
    {
      id: "s-outcome",
      navLabel: "04 — Outcome",
      heading: "04 — Outcome",
      blocks: [
        { type: "paragraph-key", text: "The project delivered a printed card game prototype, a playtested ruleset, and a blueprint for running sessions on campus." },
        { type: "image", src: "cmm-prototype.webp", caption: "The printed prototype and card sets from the group presentation." },
        { type: "paragraph", text: "In Test 8, players used all the cards and the outcome was decided in the final round. The five-player Test 12 lasted about ten minutes with the revised end condition. Playtesters described the rules as easy to understand and reported that the game could play out differently from one session to another." },
        { type: "paragraph", text: "The campus service and moderation process were proposed. A next step would be to run a hosted session with the card review and moderation procedures in place, then see whether players choose to join a follow-up activity." },
      ],
    },
  ],
};

export default content;
