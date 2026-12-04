import type { CaseStudyContent } from "./types";

const content: CaseStudyContent = {
  title: "Culture Meme Master",
  fullScreenHero: {
    background: "cmm-intro.webp",
    introImage: {
      src: "cmm-playtest.webp",
      alt: "Players trying the printed Culture Meme Master cards and scoring tokens.",
    },
  },
  heroTags: ["Experience Design", "Behavioural Design", "Service Design"],
  intro: [
    { label: "Overview", value: "A campus social experience that uses shared play to help international students start conversations and find reasons to meet again." },
    { label: "Audience", value: "Asian international students and their peers at UK universities" },
    { label: "My Role", value: "Workshop synthesis, game mechanics and playtesting, service blueprint, and ethical safeguards" },
    { label: "Team", value: "Feng Pan, Weilin Sun, Trisha Mehta, Peiyun Wu, and Min Zhou" },
    { label: "Methods", value: "Co-design, rapid prototyping, playtesting, and service mapping" },
    { label: "Year", value: "2023" },
  ],
  sections: [
    {
      id: "s-campus",
      navLabel: "The challenge",
      heading: "Designing for Cross-Cultural Connection through Play",
      blocks: [
        { type: "paragraph-key", text: "How might we help international students start conversations across cultures and find reasons to meet again?" },
        { type: "paragraph", text: "A university welcome event can bring students into the same room. Finding a topic in common, understanding an unfamiliar reference and making plans to meet again are separate challenges. We focused on the first conversation and what the campus could offer next." },
        { type: "paragraph", text: "I synthesised workshop material, helped iterate the game through playtesting and mapped the service and its ethical risks. My teammates led card content development, country colour frames and visual identity." },
        {
          type: "feature-grid",
          features: [
            { title: "12 documented playtests", description: "The team tested rules, scoring, pacing and configurations for 3–5 players." },
            { title: "Physical card game", description: "A printed prototype with replaceable cultural content informed by workshops and co-design." },
            { title: "4 follow-up concepts", description: "A proposed campus service, mapped in a blueprint, connects hosted play to shared activities." },
          ],
        },
      ],
    },
    {
      id: "s-cards",
      navLabel: "Research and synthesis",
      heading: "What gets in the way of a first conversation?",
      blocks: [
        { type: "paragraph", text: "The project explored stereotypes, culture shock and a lack of common topics or interests. We designed a support group to discuss difficult encounters and a cultural-sharing session for topics that students wanted to introduce. The project deck shows how the team filtered workshop material into prompts for both card types." },
        { type: "image", src: "cmm-workshops.webp", caption: "The workshop synthesis maps stereotypes, culture shock and shared topics to examples that could become cards." },
        {
          type: "table",
          caption: "Evidence and design opportunities",
          columns: ["Basis", "What it means for the experience"],
          rows: [
            ["Workshop synthesis", "Provide a shared subject that gives students an opening to talk. Let participants supply topics they find meaningful."],
            ["Workshop discussion", "Give students a structured, respectful way to discuss cultural differences and uncertainty."],
            ["Playtest observation", "Pair unfamiliar images and jokes with enough context for people to join the conversation."],
            ["Design hypothesis", "A turn can give quieter participants a predictable chance to contribute. Observe who speaks in a future session."],
            ["Service hypothesis", "A shared interest can suggest a follow-up activity. Evaluate whether students choose to join and reconnect."],
          ],
        },
      ],
    },
    {
      id: "s-play",
      navLabel: "Design strategy",
      heading: "Giving students a reason to talk",
      blocks: [
        { type: "paragraph", text: "We chose a tabletop game because a shared task gives face-to-face interaction a starting point. A turn distributes chances to participate, humour can make the exchange feel less formal, and student contributions keep the deck grounded in lived experience. The immediate goal was a conversation. Shared interests could then support another activity or a longer-term connection." },
        { type: "subhead", text: "Two kinds of cultural prompts" },
        { type: "paragraph", text: "Culture Cards give positive points and invite curiosity about food, art, landmarks, traditions and craft. Lingo Cards use memes, everyday habits and stereotypes as prompts, with scoring penalties in the original design. The intent was to make assumptions discussable. The penalty also created a risk when it was associated with a player’s own country." },
        {
          type: "table",
          caption: "Game mechanics and intended behaviours",
          columns: ["Mechanism", "Intended behaviour"],
          rows: [
            ["Turn-taking and shared scoring", "Give each player an opening to contribute and a reason to notice other players’ turns."],
            ["Culture Cards", "Ask about an unfamiliar reference or share an experience connected to it."],
            ["Lingo Cards and humour", "Open a discussion about customs and cultural assumptions in an informal setting."],
            ["Opening card exchange", "Give each player a choice before the first round and reduce the influence of their initial hand."],
            ["Replaceable content", "Invite participants to tell stories and shape how their cultures are represented."],
          ],
        },
        { type: "paragraph", text: "The documented prototype rules start each player with three cards and three points. After an opening exchange, players draw and play in turn. Players finish at eight points or zero, and the session ends when two players have finished." },
      ],
    },
    {
      id: "s-iteration",
      navLabel: "12 rounds of testing",
      heading: "Twelve rounds of playtesting",
      blocks: [
        { type: "paragraph", text: "We changed the rules, deck size and group size to understand where play stalled, ended too early or repeated the same moves. The durations help explain trade-offs within each setup. Participant totals, recruitment and the evaluation protocol still need confirmation." },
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
      navLabel: "The design pivot",
      heading: "From Competition to Connection",
      blocks: [
        { type: "paragraph", text: "We expected points and winning to drive engagement. The playtest notes describe players finding unfamiliar cultural references, sharing jokes and discussing the ideas behind the memes. Those conversations changed how we defined the experience." },
        { type: "decision", text: "Competition gave people a reason to take a turn. The conversations that followed gave us a reason to design for a second meeting." },
        { type: "paragraph", text: "We dropped material prizes and penalties from the concept while keeping in-game scoring to structure play. We gave cultural contribution and follow-up activities a larger role. The physical game became the first touchpoint in a campus service concept." },
      ],
    },
    {
      id: "s-refinement",
      navLabel: "Refinement and co-design",
      heading: "Making the game easier to join and shape",
      blocks: [
        { type: "subhead", text: "Put the rules at the table" },
        { type: "decision", text: "“Can't remember the rules.” — playtest feedback recorded in the project presentation" },
        { type: "paragraph", text: "A dedicated rule card, visible country labels and explicit positive and negative scoring cues gave players a way to check rules and effects during their turn." },
        { type: "subhead", text: "Give unfamiliar references context" },
        { type: "paragraph", text: "A landmark such as Uluru can be hard to place from a photo alone. We added short labels and descriptions so players could understand the reference and ask about it." },
        { type: "image", src: "cmm-card-iterations.webp", caption: "The Australia card adds the name Uluru / Ayers Rock. The same China frame can hold a contribution about table tennis or hotpot." },
        { type: "subhead", text: "Give students a way to contribute" },
        { type: "paragraph", text: "In a documented DIY session, students from different countries made interchangeable card fronts. Replaceable templates let the team use those contributions within country frames. For the service, we proposed a repeatable cycle of collecting, reviewing, contextualising and testing new cards, then revising them based on feedback." },
        { type: "subhead", text: "Make the physical kit consistent" },
        { type: "paragraph", text: "We brought Culture Cards, Lingo Cards, player identity cards, scoring tokens, rule cards and templates into one printed kit. The pieces support a conversation starter and a tool for discovering what other people care about." },
        { type: "image", src: "cmm-prototype.webp", caption: "The printed prototype shows the country card sets, rule card and scoring tokens." },
      ],
    },
    {
      id: "s-follow-up",
      navLabel: "Culture + Labs",
      heading: "Culture + Labs takes the conversation beyond the game",
      blocks: [
        { type: "paragraph-key", text: "A card can give people a topic to talk about and a reason to make plans together." },
        { type: "paragraph", text: "We proposed four ways to follow up on an interest from play. Landscape cards could lead to an outdoor activity, craft cards to a making workshop, art cards to a museum or gallery visit, and food cards to cooking together." },
        { type: "image", src: "cmm-follow-up-activities.webp", caption: "Four proposed activities turn cultural references from the game into things students could do together." },
        { type: "paragraph", text: "Culture + Labs is the proposed service around the game. Hosts would lead sessions with international and local students. Student groups, unions and university services would provide the people, venues and materials to run them." },
        { type: "image", src: "cmm-service-ecosystem.webp", caption: "An early Culture + Labs map links the card game, workshops, campus partners and an app. Its ‘themed punishment’ branch predates the decision to drop material penalties and make follow-ups voluntary." },
        {
          type: "table",
          caption: "How the service could operate",
          columns: ["Student touchpoint", "What organisers would support"],
          rows: [
            ["Discover", "Promote sessions through student unions and campus channels."],
            ["Register", "Manage sign-ups, coordinate the venue and prepare materials."],
            ["Play", "Brief facilitators, explain the rules and intervene when needed."],
            ["Connect", "Share options for students to follow up on interests they discover during play."],
            ["Reconnect", "Schedule and run follow-up activities around those interests."],
            ["Contribute and return", "Collect feedback, review contributions, refresh cards and announce future events."],
          ],
        },
        { type: "image", src: "cmm-blueprint.webp", caption: "The service blueprint connects student actions with the work of hosts, student organisations and other campus partners." },
        { type: "subhead", text: "Proposed digital extension" },
        { type: "paragraph", text: "An app could help students discover and register for events, find follow-ups, submit cultural content and reconnect with consent. Organisers could use it for scheduling, content review, feedback and reporting. This remains a proposed support tool for the in-person service." },
      ],
    },
    {
      id: "s-ethics",
      navLabel: "Ethics and inclusion",
      heading: "When humour makes a conversation harder",
      blocks: [
        { type: "paragraph-key", text: "Attaching a score penalty to a stereotype about a player’s country can make their identity feel like the target of the joke." },
        { type: "paragraph", text: "A next version would test prompts that retain humour while giving players control over what they share. A participant could choose how to identify, pass on a topic without a penalty or leave the activity. Nobody should have to speak for an entire culture." },
        { type: "paragraph", text: "For hosted sessions, we proposed reviewing culturally sensitive cards with people from multiple backgrounds, adding context where needed and rotating the deck. Simple language and scoring cues beyond colour would improve access. A code of conduct would give the host a clear way to intervene, stop a session or record an incident." },
      ],
    },
    {
      id: "s-evidence",
      navLabel: "Outcomes and evaluation",
      heading: "What the prototype showed and what a pilot would test",
      blocks: [
        { type: "paragraph", text: "The work produced a physical prototype, a co-creation approach and 12 rounds of evidence about rule clarity, pacing and group size. The blueprint and four activity concepts describe a service that would need a campus pilot. Evidence about sustained friendships, loneliness, stereotypes, belonging and adoption would require follow-up." },
        {
          type: "feature-grid",
          features: [
            { title: "At the table", description: "Observe who starts a conversation and who takes part. Ask about rule clarity, enjoyment and comfort discussing unfamiliar references." },
            { title: "Across the service", description: "Track attendance, follow-up participation, repeat visits and student contributions. Ask how participants experienced the way their cultures were represented." },
            { title: "After the event", description: "Follow up after a week and a month to learn whether people stayed in contact and how they feel about their place on campus." },
          ],
        },
        { type: "paragraph", text: "A pilot could combine pre-session questionnaires, observation, post-session interviews and later surveys. Comparing the experience with a campus icebreaker would help isolate what the structured play and follow-up offered." },
        { type: "paragraph-key", text: "The design shifted when we paid attention to what players did with a turn. They used it to find something to talk about, which helped us frame the next challenge at the scale of a campus service." },
      ],
    },
  ],
};

export default content;
