import type { CaseStudyContent } from "./types";

const content: CaseStudyContent = {
  title: "Language Echos",
  fullScreenHero: {
    background: "vrlibrary.webp",
    introImage: {
      src: "language-echos/intro.webp",
      alt: "Isometric concept model with bookshelves, stairs and reading spaces on several levels.",
    },
  },
  heroTags: ["Speculative Design", "VR Experience", "Cultural Preservation"],
  intro: [
    {
      label: "Overview:",
      value: "A speculative community library for London in 2050, where readers explore Chinese literature in VR, leave their own interpretations in books, and meet other readers in person.",
    },
    { label: "My Role:", value: "Independent research, reader experience and service design" },
    { label: "Programme:", value: "MDes Design Futures, Royal College of Art" },
    { label: "Year:", value: "2024" },
  ],
  sections: [
    {
      id: "s-context",
      navLabel: "Reader context",
      heading: "A reason to read in Chinese",
      blocks: [
        {
          type: "paragraph-key",
          text: "What would make someone return to Chinese as a language for reading, reflection and conversation?",
        },
        {
          type: "paragraph",
          text: "I explored heritage-language use among Chinese communities through a literature review and interviews. Early interviews pointed to two practical challenges: finding a personal reason to use Chinese and finding everyday opportunities to have deeper conversations in it.",
        },
        {
          type: "paragraph",
          text: "The proposal focuses on Chinese communities in London. The reader journey follows a London-born reader with limited confidence in Chinese who visits a neighbourhood library to reconnect with the language.",
        },
      ],
    },
    {
      id: "s-experience",
      navLabel: "VR reading journey",
      heading: "From paper book to shared annotation",
      blocks: [
        {
          type: "paragraph",
          text: "The reader discovers a book through the library’s recommendations and pairs the paper copy with a VR headset. Inside the book, they read with captions and highlighted notes and interact with objects in a scene drawn from the text.",
        },
        {
          type: "image",
          src: "language-echos/reading.webp",
          caption: "A reading scene from Zhuangzi combines the Chinese text with English subtitles and highlights the character 鲲.",
        },
        {
          type: "paragraph",
          text: "A speech bubble reveals notes previous readers have left in that scene. The visitor can add their own interpretation and leave it in the book for the next reader. Two people can respond to the same passage even when they visit the library at different times.",
        },
        {
          type: "image",
          src: "language-echos/interpretation.webp",
          caption: "The reader writes a sticky note inside the landscape, leaving their interpretation for future visitors.",
        },
      ],
    },
    {
      id: "s-service",
      navLabel: "Library service",
      heading: "How the library brings readers together",
      blocks: [
        {
          type: "feature-grid",
          features: [
            { title: "Reading space", description: "Paper books and headsets sit alongside tools for translation, annotation and feedback on other readers’ interpretations." },
            { title: "Book workshops", description: "People who explored the same book can meet in the library, compare readings and add new interpretations to the VR edition." },
            { title: "Cultural programme", description: "Language courses, festivals and performances offer other ways to practise Chinese and take part in library life." },
          ],
        },
        {
          type: "image",
          src: "language-echos/system.webp",
          caption: "The service map links VR reading with book workshops and a wider cultural programme.",
        },
      ],
    },
    {
      id: "s-showcase",
      navLabel: "Concept showcase",
      heading: "The library in 2050",
      blocks: [
        {
          type: "video",
          src: "language-echos/demo.mp4",
          poster: "language-echos/reading.webp",
          caption: "A 52-second excerpt from my design presentation shows the proposed reading experience, from pairing a paper book with a headset to leaving an interpretation inside the book.",
        },
        {
          type: "paragraph",
          text: "I presented the proposal through a reader journey, a service map and a roadmap. The roadmap begins with gathering feedback and piloting a VR prototype with London libraries before expanding through local partnerships.",
        },
      ],
    },
  ],
};

export default content;
