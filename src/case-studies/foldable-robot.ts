import type { CaseStudyContent } from "./types";

const content: CaseStudyContent = {
  title: "OrigamiBoticsKit",
  heroTags: ["Physical Computing", "Robotics", "Prototype"],
  intro: [
    {
      label: "Overview",
      value: "A foldable robotics kit for exploring how paper geometry and motor control can create movement.",
    },
    { label: "Year", value: "2024" },
  ],
  sections: [
    {
      id: "s-prototype",
      navLabel: "The prototype",
      heading: "The prototype",
      blocks: [
        {
          type: "paragraph-key",
          text: "How can a sheet of paper become the moving body of a robot?",
        },
        {
          type: "paragraph",
          text: "OrigamiBoticsKit pairs laser-cut paper with four micro servos, control lines, and a robot controller. The paper forms the moving structure. Changing the tension in the lines changes how that structure folds.",
        },
        {
          type: "image",
          src: "foldablerobot.webp",
          caption: "The kit components and the illustrated sequence from folding to motor control.",
        },
      ],
    },
    {
      id: "s-learning",
      navLabel: "From fold to motion",
      heading: "From fold to motion",
      blocks: [
        {
          type: "subhead",
          text: "Fold the paper and explore the structure",
        },
        {
          type: "paragraph",
          text: "The guide starts with a laser-cut sheet. Learners fold it along the marked creases, then explore how pulling the lines changes the shape.",
        },
        {
          type: "subhead",
          text: "Connect the lines to the servos",
        },
        {
          type: "paragraph",
          text: "The servos take over the pulling. The controller tightens and releases the lines, and the diagrams show how pulling along the top or bottom changes the direction of the fold.",
        },
      ],
    },
  ],
};

export default content;
