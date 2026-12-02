// Rename the app here.
export const APP_NAME = "ACT Ascend";
export const APP_TAGLINE = "Aim higher. Climb your ACT score.";

/** Public address of the site, used for link previews. Change it (and public/sitemap.xml, public/robots.txt) when the custom domain is live. */
export const SITE_URL = "https://othervel-act-ascend.zpmclaude.workers.dev";

/** Link-preview tags for pages that should show the branded card when shared. */
export const SHARE_IMAGE_META = [
  { property: "og:image", content: `${SITE_URL}/og.png` },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  { property: "og:image:alt", content: "ACT Ascend: free ACT prep that feels like a game" },
  { name: "twitter:image", content: `${SITE_URL}/og.png` },
];

/** Turn on once the Google provider is enabled in Supabase (Authentication → Providers). */
export const GOOGLE_SIGN_IN = false;

/** Cash App accounts that donations go to, without the "$". */
export const DONATION_CASHTAGS = ["UTXV", "ZurielPerales"];

export type Subject = "english" | "math" | "reading" | "science";
export const SUBJECTS: { id: Subject; label: string; minutes: number; questions: number }[] = [
  { id: "english", label: "English", minutes: 35, questions: 50 },
  { id: "math", label: "Math", minutes: 50, questions: 45 },
  { id: "reading", label: "Reading", minutes: 40, questions: 36 },
  { id: "science", label: "Science", minutes: 40, questions: 40 },
];

export const TOPICS: Record<Subject, string[]> = {
  math: ["Algebra", "Functions", "Geometry", "Trigonometry", "Statistics and Probability", "Number and Quantity"],
  english: ["Grammar and Usage", "Punctuation", "Sentence Structure", "Organization", "Rhetorical Skills"],
  reading: ["Main Ideas", "Supporting Details", "Inferences", "Author's Purpose", "Vocabulary in Context"],
  science: ["Data Interpretation", "Research Summaries", "Conflicting Viewpoints", "Scientific Reasoning"],
};

export const subjectLabel = (s: string) => SUBJECTS.find((x) => x.id === s)?.label ?? s;

/** ACT lettering: A-D for English/Reading/Science; Math alternates A-E (odd) / F-K (even). */
export function choiceLetters(subject: string, questionNumber: number, count: number): string[] {
  if (subject === "math") {
    const set = questionNumber % 2 === 1 ? ["A", "B", "C", "D", "E"] : ["F", "G", "H", "J", "K"];
    return set.slice(0, count);
  }
  const set = questionNumber % 2 === 1 ? ["A", "B", "C", "D"] : ["F", "G", "H", "J"];
  return set.slice(0, count).concat(["E", "K"].slice(0, Math.max(0, count - 4)));
}
