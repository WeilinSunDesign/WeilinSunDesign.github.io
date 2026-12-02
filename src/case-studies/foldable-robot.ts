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
  heroTags: [
    "Physical Computing",
    "Robotics",
    "STEAM Education"
  ],
  intro: [
    {
      label: "Overview:",
      value: "A robotics kit prototype that lets children turn a flat sheet of paper into a moving structure and explore what makes it bend."
    },
    {
      label: "Course:",
      value: "Design-Led Robotics, Royal College of Art"
    },
    {
      label: "My Role:",
      value: "Structure design, prototype testing, and Arduino programming"
    },
    {
      label: "Team:",
      value: "Group Cola · Weilin Sun, Lin Lin, Yuebin Zhang"
    },
    {
      label: "Year:",
      value: "2024"
    }
  ],
  sections: [
    {
      id: "s-overview",
      navLabel: "01 — Overview",
      heading: "01 — Overview",
      blocks: [
        {
          type: "paragraph-key",
          text: "How can building a moving robot help children understand the transformation from a flat pattern to a three-dimensional form?"
        },
        {
          type: "paragraph",
          text: "The kit combines laser-cut paper, control lines, micro servos, a controller, and an origami exploration guide. Learners fold the sheet, experiment with the lines by hand, then connect them to the servos to see how a motor can reproduce the same bending motion."
        },
        {
          type: "paragraph",
          text: "I designed and tested the paper structure, exploring which shapes it could take and how far it would bend under line tension. I also wrote the Arduino sketch that sequenced the four servos for motion testing."
        },
        {
          type: "image",
          src: "origamibotics-prototype-detail.webp",
          caption: "Close-up of the second prototype during assembly, showing the reflective paper folds, control lines, and servos.",
          ratio: "16/9"
        }
      ]
    },
    {
      id: "s-research",
      navLabel: "02 — Research",
      heading: "02 — Research",
      blocks: [
        {
          type: "paragraph",
          text: "The team began by looking at spaces people struggle to see or reach, such as underneath a sofa. We explored how the flexible bodies of crawling animals might inspire a compact robot that could bend as it moved."
        },
        {
          type: "subhead",
          text: "What could a robotics kit teach through its structure?"
        },
        {
          type: "paragraph",
          text: "We looked at Ozobot Evo, Sphero BOLT, and LEGO Mindstorms EV3 as references for programming, control, and assembly. Our brief focused on a different activity: giving children a flat sheet they could transform into the robot’s body, then letting them change the way it moved by rethreading it."
        },
        {
          type: "image",
          src: "origamibotics-research-map.webp",
          caption: "Group Cola’s research map connects the audience, learning activities, and intended outcomes. Children are the primary learners, with parents and teachers as potential facilitators."
        },
        {
          type: "paragraph",
          text: "The team framed three things a future workshop could observe: whether children can turn a flat template into a 3D body, explain how moving a line changes the shape, and use the controls to explore movement and direction. These were learning goals for the kit."
        }
      ]
    },
    {
      id: "s-decisions",
      navLabel: "03 — Key Decisions",
      heading: "03 — Key Decisions",
      blocks: [
        {
          type: "decision",
          text: "We reframed the folding mechanism as something children could build and experiment with. The motion became a way to explore how a crease pattern, a pull, and a change in shape relate to one another."
        },
        {
          type: "paragraph-key",
          text: "A caterpillar’s changing body shape gave us a starting point for designing motion into the folds."
        },
        {
          type: "paragraph",
          text: "The crease pattern guides where the paper bends. Holes in different locations let the builder change the path of the line and compare the resulting shapes. A servo winds and releases that line, turning a manual experiment into a motion the controller can repeat."
        },
        {
          type: "image",
          src: "origamibotics-mechanism-sketches.webp",
          caption: "Mechanism sketches from the Figma source show explorations in folded geometry, linkage, and line routing."
        },
        {
          type: "paragraph",
          text: "The first prototype explored how changing the threading path and pull angle affected the folded form. In the second iteration, the team used laser-cut sheets to test paper materials and crease patterns before integrating servos and running motion tests."
        },
        {
          type: "subhead",
          text: "Compare the threading layouts"
        },
        {
          type: "paragraph",
          text: "The fabrication drawings show where the paper folds and where the control lines pass through it. Pulling along different paths changes which part of the folded body bends, giving learners a way to connect the geometry on the sheet to the motion they see."
        },
        {
          type: "image-row",
          images: [
            {
              src: "origamibotics-fold-pattern-a.webp",
              caption: "Crease grid with paired threading holes along two rows."
            },
            {
              src: "origamibotics-fold-pattern-b.webp",
              caption: "Alternate crease and threading layout."
            }
          ]
        },
        {
          type: "subhead",
          text: "Fold, pull, then motorise"
        },
        {
          type: "paragraph",
          text: "Start with a laser-cut template and fold along the marked creases. Thread a line through one set of holes and pull it by hand. Try another path and compare which part of the body bends. Connect the line to a servo to explore how winding and releasing it changes the shape over time."
        },
        {
          type: "subhead",
          text: "Make it possible to share a new pattern"
        },
        {
          type: "paragraph",
          text: "The exploration zine was designed to guide the first build. The team envisioned a shared library where children could try patterns at different sizes and exchange new folds and threading layouts. Modular combinations and cooperative activities were directions for extending the kit."
        },
        {
          type: "image",
          src: "foldablerobot.webp",
          caption: "OrigamiBoticsKit project board showing the kit components and the folding, threading, and actuation sequence."
        }
      ]
    },
    {
      id: "s-outcome",
      navLabel: "04 — Outcome",
      heading: "04 — Outcome",
      blocks: [
        {
          type: "paragraph-key",
          text: "We built a foldable paper prototype and tested how four servo-driven lines changed its shape."
        },
        {
          type: "image",
          src: "origamibotics-prototype-workbench.webp",
          caption: "The folded body and four servos on the workbench during prototype assembly.",
          ratio: "4/3"
        },
        {
          type: "paragraph",
          text: "For the bench tests, I wrote an Arduino Uno sketch to drive four continuous-rotation servos in sequence. Each motor ran for one second, then stopped for half a second before the next motor started. The rotation direction alternated from one servo to the next. We used this sequence to explore how line tension affected bending and stability, and whether parallel threading could produce forward motion."
        },
        {
          type: "paragraph",
          text: "In my Arduino sketch, servo_1.write(0) and servo_2.write(180) start the first two motors in opposite directions. Each run uses delay(1000), followed by a neutral write(90) and delay(500). The same timing carries through to the third and fourth servos."
        },
        {
          type: "paragraph",
          text: "The team planned to test the control and motion components separately before integrating the remote. The next stage would be observing children using the kit in a school, community, or home setting, then revising the instructions and hardware based on where they got stuck. The project documentation records the bench work and sets out these later tests as plans."
        }
      ]
    }
  ]
};

export default content;
