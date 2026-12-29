import type { CaseStudyContent } from "./types";

const content: CaseStudyContent = {
  title: "Culture Meme Master",
  largerBodyText: true,
  fullScreenHero: {
    background: "cmm-intro.webp",
    introImage: {
      src: "cmm-playtest.webp",
      alt: "Players trying the printed Culture Meme Master cards and scoring tokens.",
    },
  },
  heroTags: ["Academic Group Project", "Co-design", "Game Design"],
  intro: [
    { label: "Overview", value: "An exploratory design study of how students use cultural references in a card game to start conversations across cultures." },
    { label: "Focus", value: "Asian international students and their peers at UK universities" },
    { label: "My Role", value: "Workshop synthesis, game mechanics and playtesting, service blueprint, and ethical safeguards" },
    { label: "Team", value: "Feng Pan, Weilin Sun, Trisha Mehta, Peiyun Wu, and Min Zhou" },
    { label: "Methods", value: "Co-design, rapid prototyping, playtesting, and service mapping" },
    { label: "Year", value: "2023" },
  ],
  sections: [
    {
      id: "s-campus",
      navLabel: "01 — Research question",
      heading: "01 — What happens when someone misses the joke?",
      blocks: [
        { type: "paragraph", text: "A meme can make two strangers laugh together. It can also leave someone wondering what everyone else finds funny. For international students meeting their peers on campus, that gap in familiarity interested us." },
        { type: "paragraph-key", text: "How might a card game make it easier for students to ask about an unfamiliar cultural reference and share a story of their own?" },
        { type: "paragraph", text: "We explored this question through two workshops, a printed prototype and twelve rounds of playtesting. I synthesised the workshop material, helped revise the rules and mapped possible follow-up activities. My teammates led the card content and visual design." },
      ],
    },
    {
      id: "s-cards",
      navLabel: "02 — Workshops",
      heading: "02 — From student experiences to card prompts",
      blocks: [
        { type: "paragraph", text: "In the support group workshop, students discussed stereotypes and moments of culture shock. The cultural sharing workshop approached the same encounter from another angle. What would students like someone else to ask them about?" },
        { type: "image", src: "cmm-workshops.webp", caption: "The workshop synthesis maps stereotypes, culture shock and shared topics to examples that could become cards." },
        { type: "paragraph", text: "I grouped the material around three recurring difficulties. Each suggested a different question for the prototype." },
        {
          type: "table",
          caption: "Questions drawn from the workshops",
          columns: ["Workshop theme", "Design question"],
          rows: [
            ["No common topic", "Could a card on the table give strangers something specific to ask about?"],
            ["Culture shock", "How much context would someone need to join in if a custom was unfamiliar?"],
            ["Stereotypes", "Could players question an assumption without having to speak for a whole country?"],
          ],
        },
      ],
    },
    {
      id: "s-play",
      navLabel: "03 — Game prototype",
      heading: "03 — Giving each player a turn",
      blocks: [
        { type: "paragraph", text: "We chose a tabletop game so everyone could look at the same image. We hoped that taking turns would give quieter players an opening to speak. Whether they used that opening was a separate question." },
        { type: "subhead", text: "Two ways into a conversation" },
        { type: "paragraph", text: "Culture Cards awarded points for references to food, art, places and traditions. A picture of hotpot, for example, could invite players to describe how they eat with friends. Lingo Cards used memes, habits and stereotypes to invite discussion about assumptions. Early versions attached penalties to these cards." },
        { type: "image", src: "cmm-prototype.webp", caption: "The printed prototype shows the country card sets, rule card and scoring tokens." },
        { type: "subhead", text: "How the game works" },
        { type: "paragraph", text: "The documented prototype rules start each player with three cards and three points. After an opening exchange, players draw and play in turn. Players finish at eight points or zero, and the session ends when two players have finished." },
      ],
    },
    {
      id: "s-iteration",
      navLabel: "04 — Playtesting",
      heading: "04 — Twelve rounds of playtesting",
      blocks: [
        { type: "paragraph", text: "Before we could study the conversations, we needed a game that kept people at the table. We tried groups of three to five and varied the deck, scoring and end conditions. We used session lengths and notes on stalled or repetitive play to guide each revision." },
        { type: "subhead", text: "Tests 1–3 · Give players time to engage" },
        { type: "paragraph", text: "Players could be eliminated early and some endings were ambiguous. We introduced three starting points, revised scoring and clarified how the game ends, including when players reach an end condition together." },
        { type: "subhead", text: "Tests 4–5 · Balance the deck and the target" },
        { type: "paragraph", text: "A ten-point target could exhaust the deck before a result. We tested the threshold alongside deck size and increased the deck from 32 to 40 cards." },
        { type: "subhead", text: "Tests 6–8 · Avoid runaway scores" },
        { type: "paragraph", text: "Culture Cards associated with a player’s own country could push the score up too quickly. We reduced the bonus from two to one. Test 8 lasted 8:09 and was decided in the final round, with more room for strategic interaction." },
        { type: "subhead", text: "Tests 9–12 · Change the ending across group sizes" },
        { type: "paragraph", text: "The three-player game lost variety late on. In the five-player tests, an eight-point target produced a long endgame at 11:35. A seven-point target shortened play to 5:56 and encouraged repeated blocking moves. Test 12 changed the ending so play stopped once two players had finished. It lasted 10:12." },
        {
          type: "table",
          caption: "Recorded durations for all 12 tests",
          collapsible: true,
          columns: ["Round", "Duration"],
          rows: [
            ["Test 1", "Not recorded"], ["Test 2", "Not recorded"], ["Test 3", "7:42"],
            ["Test 4", "7:35"], ["Test 5", "7:15"], ["Test 6", "6:37"],
            ["Test 7", "7:06"], ["Test 8", "8:09"], ["Test 9", "7:45"],
            ["Test 10", "11:35"], ["Test 11", "5:56"], ["Test 12", "10:12"],
          ],
        },
      ],
    },
    {
      id: "s-pivot",
      navLabel: "05 — Observations",
      heading: "05 — When players paused to explain a meme",
      blocks: [
        { type: "paragraph", text: "We expected players to focus on scoring. Our notes also describe players sharing jokes and explaining the references behind unfamiliar memes. The rules required a player to draw and play a card. Explaining why it was funny was something players chose to do." },
        { type: "paragraph-key", text: "A gap in what two players knew could give them something to talk about. The challenge was giving both of them a way into that exchange." },
        { type: "paragraph", text: "We kept points to organise turns and dropped the idea of material rewards and penalties. We then revisited what players could read on the cards and who could choose the references." },
        { type: "subhead", text: "Making a reference easier to ask about" },
        { type: "paragraph", text: "A photograph of Uluru gave little help to someone who did not recognise it. Adding a name and short description gave that player a starting point for a question. We also added a rule card and clearer scoring cues after players reported difficulty remembering the rules." },
        { type: "image", src: "cmm-card-iterations.webp", caption: "The Australia card adds the name Uluru / Ayers Rock. The same China frame can hold a contribution about table tennis or hotpot." },
        { type: "subhead", text: "Letting students choose the subject" },
        { type: "paragraph", text: "In a DIY session, students from different countries made interchangeable card fronts. The same China frame could hold table tennis or hotpot. Choosing what went inside the frame gave students a say in which stories appeared in the deck." },
      ],
    },
    {
      id: "s-ethics",
      navLabel: "06 — Critical reflection",
      heading: "06 — Who gets to tell the joke?",
      blocks: [
        { type: "paragraph", text: "Even when students chose the image, we still organised the deck by country. That choice suggested that a personal experience could represent a whole nation. An early rule made the problem more visible by deducting points when a stereotype matched a player’s own country." },
        { type: "paragraph-key", text: "What room does a player have to disagree with a stereotype when the game has already assigned it to them?" },
        { type: "paragraph", text: "In another iteration, I would let players decide how to identify and pass on any prompt without penalty. I would also ask students from different backgrounds to review the cards and compare how the same joke feels to the person telling it and the person it describes." },
      ],
    },
    {
      id: "s-evidence",
      navLabel: "07 — Study limitations",
      heading: "07 — What can we conclude from playtesting?",
      blocks: [
        { type: "paragraph", text: "The clearest findings concern the game itself. We documented early exits, repeated moves and confusion about the rules. Several variables changed across rounds, so we cannot attribute differences in session length to a single rule." },
        { type: "paragraph", text: "The notes offer examples of spontaneous conversation. They do not tell us how often it happened, who stayed quiet or whether anyone felt excluded. The records also lack a confirmed participant count and recruitment details. The same person may have played in several rounds." },
        { type: "paragraph", text: "A follow-up study could compare the game with a campus icebreaker. I would record who asks the first question, who responds and whether others join in. Private interviews afterwards could reveal moments when someone laughed along despite feeling uncomfortable." },
      ],
    },
    {
      id: "s-follow-up",
      navLabel: "08 — Further research",
      heading: "08 — Would students choose to meet again?",
      blocks: [
        { type: "paragraph", text: "Culture + Labs was our proposal for exploring a question the playtests could not answer. If two players discovered a shared interest, would they choose to spend time together after the game?" },
        { type: "image", src: "cmm-follow-up-activities.webp", caption: "Four proposed activities turn cultural references from the game into things students could do together." },
        { type: "paragraph", text: "A food card could lead to cooking together, a landscape to a walk, a craft to a workshop and an artwork to a gallery visit. We mapped how student groups and university staff could support these voluntary activities." },
        { type: "image", src: "cmm-service-ecosystem.webp", caption: "An early Culture + Labs map links the card game, workshops, campus partners and an app. Its ‘themed punishment’ branch predates the decision to drop material penalties and make follow-ups voluntary." },
        { type: "image", src: "cmm-blueprint.webp", caption: "The service blueprint connects student actions with the work of hosts, student organisations and other campus partners." },
        { type: "paragraph", text: "A campus pilot could invite players to follow up after a week and a month to discuss whether they met again and what made that possible. Our study ends at the table. Whether those first conversations grew into friendships remains open." },
      ],
    },
  ],
};

export default content;
