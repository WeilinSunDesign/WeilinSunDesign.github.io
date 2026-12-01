import type { CaseStudyContent } from "./types";

const content: CaseStudyContent = {
  title: "OrigamiBoticsKit",
  fullScreenHero: {
    background: "foldablerobot.webp",
    introImage: {
      src: "origamibotics-kit-intro.webp",
      alt: "Laser-cut paper, control lines, servos, and an Arduino Uno laid out for the kit.",
    },
  },
  heroTags: ["Physical Computing", "Robotics", "STEAM Education"],
  intro: [
    {
      label: "Overview",
      value: "A robotics kit prototype that lets children turn a flat sheet of paper into a moving structure and explore what makes it bend.",
    },
    { label: "Course", value: "Design-Led Robotics, Royal College of Art" },
    { label: "Team", value: "Group Cola · Weilin Sun, Lin Lin, Yuebin Zhang" },
    { label: "Year", value: "2024" },
  ],
  sections: [
    {
      id: "s-prototype",
      navLabel: "The kit",
      heading: "The kit",
      blocks: [
        {
          type: "paragraph-key",
          text: "How can building a moving robot help children understand the transformation from a flat pattern to a three-dimensional form?",
        },
        {
          type: "image",
          src: "foldablerobot.webp",
          caption: "OrigamiBoticsKit project board showing the kit components and the folding, threading, and actuation sequence.",
        },
        {
          type: "paragraph",
          text: "The kit combines laser-cut paper, control lines, micro servos, a controller, and an origami exploration guide. Learners fold the sheet, experiment with the lines by hand, then connect them to the servos to see how a motor can reproduce the same bending motion.",
        },
      ],
    },
    {
      id: "s-direction",
      navLabel: "The design shift",
      heading: "The design shift",
      blocks: [
        {
          type: "paragraph",
          text: "The team began by looking at spaces people struggle to see or reach, such as underneath a sofa. We explored how the flexible bodies of crawling animals might inspire a compact robot that could bend as it moved.",
        },
        {
          type: "decision",
          text: "We reframed the folding mechanism as something children could build and experiment with. The motion became a way to explore how a crease pattern, a pull, and a change in shape relate to one another.",
        },
      ],
    },
    {
      id: "s-learning",
      navLabel: "From fold to motion",
      heading: "From fold to motion",
      blocks: [
        {
          type: "paragraph",
          text: "The first prototype explored how changing the threading path and pull angle affected the folded form. In the second iteration, the team used laser-cut sheets to test paper materials and crease patterns before integrating servos and running motion tests.",
        },
        {
          type: "image",
          src: "origamibotics-prototype-process.webp",
          caption: "Group Cola prototype documentation. Early fold and pull-angle studies, followed by laser cutting, material trials, servo assembly, and motion testing.",
        },
        {
          type: "subhead",
          text: "Compare the threading layouts",
        },
        {
          type: "paragraph",
          text: "The fabrication drawings show where the paper folds and where the control lines pass through it. Pulling along different paths changes which part of the folded body bends, giving learners a way to connect the geometry on the sheet to the motion they see.",
        },
        {
          type: "image-row",
          images: [
            { src: "origamibotics-fold-pattern-a.webp", caption: "Crease grid with paired threading holes along two rows." },
            { src: "origamibotics-fold-pattern-b.webp", caption: "Alternate crease and threading layout." },
          ],
        },
      ],
    },
    {
      id: "s-testing",
      navLabel: "Testing and next steps",
      heading: "Testing and next steps",
      blocks: [
        {
          type: "paragraph",
          text: "For the bench tests, the team used an Arduino Uno and continuous-rotation servos to wind and release the lines. We examined the stability of the folded body and whether parallel threading could drive forward motion. The sketch below shows a two-servo trial with timed changes in direction and pauses between movements.",
        },
        {
          type: "image",
          src: "origamibotics-arduino-test.webp",
          caption: "Excerpt from the Arduino Uno sketch used to sequence two servos during a motion trial.",
        },
        {
          type: "paragraph",
          text: "The next steps were to test the remote control and observe children assembling and using the kit. Those sessions would help the team assess which folding and threading steps need clearer instructions and which activities best support spatial exploration.",
        },
      ],
    },
  ],
};

export default content;
