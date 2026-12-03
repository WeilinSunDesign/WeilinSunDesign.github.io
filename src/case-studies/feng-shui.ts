import type { CaseStudyContent } from "./types";

const content: CaseStudyContent = {
  title: "GEOM — Cyber Feng Shui Advisor",
  fullScreenHero: {
    background: "geom/cover.webp",
    introImage: {
      src: "geom/bagua.webp",
      alt: "Illustration of GEOM's bedroom plan with colour-coded furniture, a compass and the nine Bagua zones.",
    },
  },
  heroTags: ["Creative Computing", "Spatial Interaction", "Conversational AI"],
  intro: [
    { label: "Overview:", value: "A bilingual web prototype that pairs an editable bedroom plan and a Bagua overlay with a conversational feng shui advisor." },
    { label: "Focus:", value: "Room editor, orientation, and how the current layout becomes context for chat" },
    { label: "Tools:", value: "React, Vite, and the Anthropic API" },
    { label: "Year:", value: "2026" },
  ],
  sections: [
    {
      id: "s-room",
      navLabel: "01 — Build the room",
      heading: "01 — Build the room",
      blocks: [
        { type: "paragraph-key", text: "How can a conversation about feng shui start with the room someone actually lives in?" },
        { type: "paragraph", text: "GEOM starts with an editable bedroom. A user can set the room dimensions, drag and resize furniture, and add custom items. Doors and windows snap to walls, so they stay attached to the plan as the user places them. The starter layout gives users something concrete to edit before asking a question." },
        { type: "image", src: "geom/planner.webp", caption: "Illustration of the prototype workspace, with the furniture palette, floor plan and conversation side by side." },
      ],
    },
    {
      id: "s-direction",
      navLabel: "02 — Set the direction",
      heading: "02 — Set the direction",
      blocks: [
        { type: "paragraph", text: "Dragging the compass sets which direction faces the top of the plan in 45-degree steps. The optional Bagua layer divides the room into nine zones and updates their labels with the chosen orientation. A user can turn that layer on to inspect the zones and off to edit the layout with less visual clutter." },
        { type: "decision", text: "Furniture stays in place when the compass turns. Its zone changes because the reference direction changes." },
      ],
    },
    {
      id: "s-conversation",
      navLabel: "03 — Ask about the layout",
      heading: "03 — Ask about the layout",
      blocks: [
        { type: "paragraph", text: "Save turns the current layout into a short description containing the facing direction, room dimensions, and each item's zone. GEOM adds that description to the conversation context. After moving a piece of furniture, the user can select Renew to update the context before asking a follow-up question." },
        { type: "image", src: "geom/layout-context.webp", caption: "A worked example shows how the saved room passes a facing direction, dimensions and furniture zones to the chat." },
        { type: "paragraph", text: "Users can start with a suggested question, write their own, and switch between English and Chinese. The assistant uses a brief, lightly mystical voice and is prompted to suggest one or two concrete changes that users can consider and try on the plan." },
      ],
    },
    {
      id: "s-prototype",
      navLabel: "04 — Prototype scope",
      heading: "04 — Prototype scope",
      blocks: [
        { type: "paragraph", text: "The React prototype handles room editing and zone assignment in the browser. A server-side endpoint handles the Claude conversation. Saving updates the context for the active session. The prototype explores how a spatial representation shapes a conversation about feng shui as a cultural practice." },
      ],
    },
  ],
};

export default content;
