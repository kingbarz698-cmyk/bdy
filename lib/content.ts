export type Settings = {
  recipientName: string;
  age: number;
  anniversary: string;
  heroMeta: string;
  heroLine: string;
  intro: string;
  letter: string;
  letterClosing: string;
  finalMessage: string;
  videoUrl?: string;
  videoPoster?: string;
};

export type Memory = {
  order: number;
  title: string;
  date: string;
  photoUrl: string;
  story: string;
};

export type GalleryItem = {
  order: number;
  photoUrl: string;
  caption: string;
  date: string;
  location?: string;
  memory?: string;
};

export type Thing = {
  order: number;
  keyword: string;
  observation: string;
};

export type LittleThing = {
  order: number;
  text: string;
};

// Fallback data reflecting the original markdown content when CMS is disabled
export async function getSettings(): Promise<Settings> {
  return {
    recipientName: "Bebe",
    age: 20,
    anniversary: "01 January",
    heroMeta: "01.01 / 2026",
    heroLine: "20 looks good on you.",
    intro: "A small collection of memories, for you.",
    letter: "Happy Birthday Bebe!\n\nThis is a special letter for you on your 20th birthday.",
    letterClosing: "Love, always",
    finalMessage: "Happy Birthday.",
  };
}

export async function getMemories(): Promise<Memory[]> {
  return [
    { order: 1, title: "[MONTH 01 TITLE]", date: "[DATE]", photoUrl: "/placeholder.png", story: "[PERSONAL STORY]" },
    { order: 2, title: "[MONTH 02 TITLE]", date: "[DATE]", photoUrl: "/placeholder.png", story: "[PERSONAL STORY]" },
    { order: 3, title: "[MONTH 03 TITLE]", date: "[DATE]", photoUrl: "/placeholder.png", story: "[PERSONAL STORY]" },
    { order: 4, title: "[MONTH 04 TITLE]", date: "[DATE]", photoUrl: "/placeholder.png", story: "[PERSONAL STORY]" },
    { order: 5, title: "[MONTH 05 TITLE]", date: "[DATE]", photoUrl: "/placeholder.png", story: "[PERSONAL STORY]" },
    { order: 6, title: "[MONTH 06 TITLE]", date: "[DATE]", photoUrl: "/placeholder.png", story: "[PERSONAL STORY]" },
    { order: 7, title: "[MONTH 07 TITLE]", date: "[DATE]", photoUrl: "/placeholder.png", story: "[PERSONAL STORY]" },
    { order: 8, title: "[MONTH 08 TITLE]", date: "[DATE]", photoUrl: "/placeholder.png", story: "[PERSONAL STORY]" },
  ];
}

export async function getGallery(): Promise<GalleryItem[]> {
  return [];
}

export async function getThings(): Promise<Thing[]> {
  return [
    { order: 1, keyword: "BLUE", observation: "Her favorite color is a soft blue. She can look at it for hours and never get tired." },
    { order: 2, keyword: "BROWNIES", observation: "My scrinissed into her birds 8 months, and the sportctond experiences at the next chapter." },
    { order: 3, keyword: "CATS", observation: "Always stopping to pet every stray cat we meet on the street." },
  ];
}

export async function getLittleThings(): Promise<LittleThing[]> {
  return [];
}
