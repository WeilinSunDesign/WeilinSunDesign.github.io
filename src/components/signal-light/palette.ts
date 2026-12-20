// Signal Light's original pairings, using the hues from the web demonstration.
export const palette = {
  Happiness: { hue: "Yellow", colour: "#f1b93c" },
  Surprise: { hue: "Blue", colour: "#56b9f0" },
  Sadness: { hue: "Purple", colour: "#a17ad8" },
  Fear: { hue: "Green", colour: "#6fcf97" },
  Anger: { hue: "Red", colour: "#eb5757" },
  Disgust: { hue: "Pink", colour: "#ee83be" },
};

export type Mood = keyof typeof palette;
export const moods = Object.keys(palette) as Mood[];
