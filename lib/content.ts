import { adminDb, isFirebaseConfigured } from '@/lib/firebaseAdmin';

export type Settings = {
  recipientName: string;
  age: number;
  anniversary: string;
  heroMeta: string;
  heroLine: string;
  heroPhotoUrl?: string;
  intro: string;
  letter: string;
  letterClosing: string;
  finalMessage: string;
  videoUrl?: string;
  videoPoster?: string;

  // Section titles — every one of these is plain text, editable from the
  // admin panel. Use a literal "\n" for a manual line break.
  introTitle: string;
  eightMonthsTitle: string;
  galleryTitle: string;
  thingsFeelTitle: string;
  thingsFeelCaption: string;
  twentyThingsTitle: string;
  littleThingsTitle: string;
  videoTitle: string;
  videoCaption: string;
  finalSurpriseTitle: string;

  /** Photo revealed inside the gift box on the Final Surprise section. */
  finalPhotoUrl?: string;
  /** Photo shown in the polaroid keychain on the Little Things section. */
  keychainPhotoUrl?: string;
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
  date?: string;
  location?: string;
  memory?: string;
};

export type Thing = {
  order: number;
  keyword: string;
  observation: string;
  photoUrl?: string;
};

export type LittleThing = {
  order: number;
  text: string;
};

/** The 3-photo moodboard on the "Things That Feel Like Bebe" section. */
export type MoodboardItem = {
  order: number;
  photoUrl: string;
  caption?: string;
};

/* ------------------------------------------------------------------ */
/* Fallback data — used automatically until Firebase is configured,   */
/* or if a document hasn't been saved from the admin panel yet.       */
/* ------------------------------------------------------------------ */

const FALLBACK_SETTINGS: Settings = {
  recipientName: "Bebe",
  age: 20,
  anniversary: "01 January",
  heroMeta: "01.01 / 2026",
  heroLine: "20 looks\ngood on you.",
  intro: "Someone made this for me. A dedicated space curated thoughtfully to capture the essence of our journey. This isn't just a collection of photos; it's a digital archive of moments, feelings, and the little things that often go unnoticed.\n\nAs you scroll through, take your time. Each piece was placed with intention, meant to reflect the warmth, the laughter, and the quiet comfort of being together.",
  letter: "Happy Birthday Bebe!\n\nThis is a special letter for you on your 20th birthday.",
  letterClosing: "Love, always",
  finalMessage: "This is just a small note before the biggest surprise. Thank you for being exactly who you are — every single day with you feels like a gift.",

  introTitle: "INTRODUCTION",

  eightMonthsTitle: "OUR 8 MONTHS",
  galleryTitle: "MEMORY HORIZONTAL\nSCROLL",
  thingsFeelTitle: "THINGS THAT FEEL\nLIKE BEBE",
  thingsFeelCaption: "CAPTION WITH BEBE",
  twentyThingsTitle: "THINGS\nABOUT BEBE",
  littleThingsTitle: "LITTLE THINGS\nI REMEMBER",
  videoTitle: "VIDEO",
  videoCaption:
    "High quality, natural play of a morning someone reminds what candid smiles are meant to visually be.",
  finalSurpriseTitle: "FINAL\nSURPRISE",
};

const FALLBACK_MEMORIES: Memory[] = [
  { order: 1, title: "[MONTH 01 TITLE]", date: "[DATE]", photoUrl: "", story: "[PERSONAL STORY]" },
  { order: 2, title: "[MONTH 02 TITLE]", date: "[DATE]", photoUrl: "", story: "[PERSONAL STORY]" },
  { order: 3, title: "[MONTH 03 TITLE]", date: "[DATE]", photoUrl: "", story: "[PERSONAL STORY]" },
  { order: 4, title: "[MONTH 04 TITLE]", date: "[DATE]", photoUrl: "", story: "[PERSONAL STORY]" },
  { order: 5, title: "[MONTH 05 TITLE]", date: "[DATE]", photoUrl: "", story: "[PERSONAL STORY]" },
  { order: 6, title: "[MONTH 06 TITLE]", date: "[DATE]", photoUrl: "", story: "[PERSONAL STORY]" },
  { order: 7, title: "[MONTH 07 TITLE]", date: "[DATE]", photoUrl: "", story: "[PERSONAL STORY]" },
  { order: 8, title: "[MONTH 08 TITLE]", date: "[DATE]", photoUrl: "", story: "[PERSONAL STORY]" },
];

const FALLBACK_THINGS: Thing[] = [
  { order: 1, keyword: "BLUE", observation: "Her favorite color is a soft blue. She can look at it for hours and never get tired." },
  { order: 2, keyword: "BROWNIES", observation: "She always orders brownies whenever we get dessert together." },
  { order: 3, keyword: "CATS", observation: "Always stopping to pet every stray cat we meet on the street." },
];

const FALLBACK_LITTLE_THINGS: LittleThing[] = [];

const FALLBACK_GALLERY: GalleryItem[] = [
  { order: 1, photoUrl: "", caption: "Moment" },
  { order: 2, photoUrl: "", caption: "Escape" },
  { order: 3, photoUrl: "", caption: "Together" },
];

const FALLBACK_MOODBOARD: MoodboardItem[] = [
  { order: 1, photoUrl: "" },
  { order: 2, photoUrl: "" },
  { order: 3, photoUrl: "" },
];

/* ------------------------------------------------------------------ */
/* Firestore-backed getters, with automatic fallback                  */
/* ------------------------------------------------------------------ */

async function readDoc<T>(docPath: string, fallback: T): Promise<T> {
  if (!isFirebaseConfigured || !adminDb) return fallback;
  try {
    const snap = await adminDb.doc(docPath).get();
    if (!snap.exists) return fallback;
    const data = snap.data();
    return (data as T) ?? fallback;
  } catch (err) {
    console.error(`[content] Failed to read "${docPath}" from Firestore, using fallback.`, err);
    return fallback;
  }
}

export async function getSettings(): Promise<Settings> {
  const data = await readDoc<Partial<Settings>>('content/settings', {});
  return { ...FALLBACK_SETTINGS, ...data };
}

export async function getMemories(): Promise<Memory[]> {
  const data = await readDoc<{ items?: Memory[] }>('content/memories', {});
  return data.items && data.items.length > 0 ? data.items : FALLBACK_MEMORIES;
}

export async function getGallery(): Promise<GalleryItem[]> {
  const data = await readDoc<{ items?: GalleryItem[] }>('content/gallery', {});
  return data.items && data.items.length > 0 ? data.items : FALLBACK_GALLERY;
}

export async function getThings(): Promise<Thing[]> {
  const data = await readDoc<{ items?: Thing[] }>('content/things', {});
  return data.items && data.items.length > 0 ? data.items : FALLBACK_THINGS;
}

export async function getLittleThings(): Promise<LittleThing[]> {
  const data = await readDoc<{ items?: LittleThing[] }>('content/littleThings', {});
  return data.items ?? FALLBACK_LITTLE_THINGS;
}

export async function getMoodboard(): Promise<MoodboardItem[]> {
  const data = await readDoc<{ items?: MoodboardItem[] }>('content/moodboard', {});
  return data.items && data.items.length > 0 ? data.items : FALLBACK_MOODBOARD;
}
