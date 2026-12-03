import type { CaseStudyContent } from "./types";

const content: CaseStudyContent = {
  title: "Kankan — Cyber Feng Shui Advisor",
  fullScreenHero: {
    background: "geom/cover.webp",
    introImage: {
      src: "geom/bagua.webp",
      alt: "Illustration of Kankan's bedroom plan with colour-coded furniture, a compass and the nine Bagua zones.",
    },
  },
  heroTags: ["Creative Computing", "Spatial Interaction", "Conversational AI"],
  intro: [
    { label: "Overview:", value: "Kankan (看看) is a bilingual web app for exploring feng shui in your own bedroom. It connects a room planner, a direction-aware Bagua map, and an AI advisor in one workspace." },
    { label: "Languages:", value: "English and Simplified Chinese" },
    { label: "Year:", value: "2026" },
  ],
  sections: [
    {
      id: "s-user-needs",
      navLabel: "User needs",
      heading: "User needs",
      blocks: [
        { type: "paragraph-key", text: "A feng shui question about where to place a bed depends on the room it goes in." },
        { type: "paragraph", text: "Someone rearranging a bedroom has to account for fixed doors and windows, the direction the room faces, and furniture they already own. Kankan gives them a way to represent those constraints and compare possible arrangements before moving anything." },
      ],
    },
    {
      id: "s-audience",
      navLabel: "Target audience",
      heading: "Target audience",
      blocks: [
        { type: "paragraph", text: "Kankan is designed for people arranging a bedroom who want a practical way to explore feng shui. The starter room and optional Bagua overlay make it possible to follow the advice while learning the names of the zones." },
      ],
    },
    {
      id: "s-architecture",
      navLabel: "Product architecture",
      heading: "Product architecture",
      blocks: [
        {
          type: "feature-grid",
          features: [
            { title: "Room planner", description: "The floor plan holds room dimensions, furniture positions, doors and windows. Users can drag, resize and add objects." },
            { title: "Compass and Bagua", description: "The compass sets the room’s orientation. Kankan uses that direction and each object's position to place it in one of nine Bagua zones." },
            { title: "AI advisor", description: "The chat uses the saved room description and the user's question to suggest changes they can try on the plan." },
          ],
        },
        { type: "paragraph", text: "Save translates the visual plan into room dimensions, a facing direction, and a list of objects with their zones. The advisor uses that snapshot until the user selects Renew, which lets them plan a second arrangement and ask how the advice changes." },
        { type: "image", src: "geom/layout-context.webp", caption: "The saved layout gives the advisor the facing direction, room dimensions and Bagua zones of the furniture." },
      ],
    },
    {
      id: "s-product",
      navLabel: "Product showcase",
      heading: "Product showcase",
      blocks: [
        { type: "paragraph-key", text: "Arrange a room, see its Bagua zones, and ask a question about the layout." },
        { type: "product-preview", productName: "Kankan", url: "https://kankan-fs.netlify.app/" },
      ],
    },
  ],
};

export default content;
