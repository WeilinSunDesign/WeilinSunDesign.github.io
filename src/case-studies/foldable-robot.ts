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
    { label: "My role", value: "Structure design and testing" },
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
        {
          type: "paragraph",
          text: "My focus within Group Cola was the paper structure and its testing. I worked on how the folded body responded to different pulls, including the shapes it could take and how far it could bend under line tension.",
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
          type: "subhead",
          text: "What could a robotics kit teach through its structure?",
        },
        {
          type: "paragraph",
          text: "We looked at Ozobot Evo, Sphero BOLT, and LEGO Mindstorms EV3 as references for programming, control, and assembly. Our brief focused on a different activity: giving children a flat sheet they could transform into the robot’s body, then letting them change the way it moved by rethreading it.",
        },
        {
          type: "decision",
          text: "We reframed the folding mechanism as something children could build and experiment with. The motion became a way to explore how a crease pattern, a pull, and a change in shape relate to one another.",
        },
        {
          type: "image",
          src: "origamibotics-research-map.webp",
          caption: "Group Cola’s research map connects the audience, learning activities, and intended outcomes. Children are the primary learners, with parents and teachers as potential facilitators.",
        },
        {
          type: "paragraph",
          text: "The team framed three things a future workshop could observe: whether children can turn a flat template into a 3D body, explain how moving a line changes the shape, and use the controls to explore movement and direction. These were learning goals for the kit.",
        },
      ],
    },
    {
      id: "s-learning",
      navLabel: "From fold to motion",
      heading: "From fold to motion",
      blocks: [
        {
          type: "paragraph-key",
          text: "A caterpillar’s changing body shape gave us a starting point for designing motion into the folds.",
        },
        {
          type: "paragraph",
          text: "The crease pattern guides where the paper bends. Holes in different locations let the builder change the path of the line and compare the resulting shapes. A servo winds and releases that line, turning a manual experiment into a motion the controller can repeat.",
        },
        {
          type: "image",
          src: "origamibotics-mechanism-sketches.webp",
          caption: "Mechanism sketches from the Figma source show explorations in folded geometry, linkage, and line routing.",
        },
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
      id: "s-experience",
      navLabel: "Using the kit",
      heading: "Using the kit",
      blocks: [
        {
          type: "subhead",
          text: "Fold, pull, then motorise",
        },
        {
          type: "paragraph",
          text: "Start with a laser-cut template and fold along the marked creases. Thread a line through one set of holes and pull it by hand. Try another path and compare which part of the body bends. Connect the line to a servo to explore how winding and releasing it changes the shape over time.",
        },
        {
          type: "subhead",
          text: "Make it possible to share a new pattern",
        },
        {
          type: "paragraph",
          text: "The exploration zine was designed to guide the first build. The team envisioned a shared library where children could try patterns at different sizes and exchange new folds and threading layouts. Modular combinations and cooperative activities were directions for extending the kit.",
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
          text: "For the bench tests, the team used an Arduino Uno and four continuous-rotation servos to explore how winding and releasing the lines affected movement. We examined bending angles, folded shapes, and stability, and investigated whether parallel threading could produce forward motion. The sketch below shows a separate two-servo trial with timed changes in direction and pauses.",
        },
        {
          type: "image",
          src: "origamibotics-arduino-test.webp",
          caption: "Excerpt from the Arduino Uno sketch used to sequence two servos during a motion trial.",
        },
        {
          type: "paragraph",
          text: "The team planned to test the control and motion components separately before integrating the remote. The next stage would be observing children using the kit in a school, community, or home setting, then revising the instructions and hardware based on where they got stuck. The project documentation records the bench work and sets out these later tests as plans.",
        },
      ],
    },
  ],
};

export default content;
