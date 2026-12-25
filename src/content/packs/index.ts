import type { TablesInsert } from "@/integrations/supabase/types";
import { diagEnglish } from "./diag-english";
import { diagMath } from "./diag-math";
import { diagReading } from "./diag-reading";
import { practiceEnglish1 } from "./practice-english-1";
import { practiceMath1 } from "./practice-math-1";
import { practiceReading1 } from "./practice-reading-1";
import { practiceEnglish2 } from "./practice-english-2";
import { practiceMath2 } from "./practice-math-2";
import { practiceReading2 } from "./practice-reading-2";
import { practiceScience1 } from "./practice-science-1";
import { practiceMath3 } from "./practice-math-3";
import { practiceEnglish3 } from "./practice-english-3";
import { practiceReading3 } from "./practice-reading-3";
import { practiceEnglish4 } from "./practice-english-4";
import { practiceScience2 } from "./practice-science-2";
import { practiceMath4 } from "./practice-math-4";
import { practiceScience3 } from "./practice-science-3";
import { practiceMath5 } from "./practice-math-5";
import { practiceEnglish5 } from "./practice-english-5";
import { practiceReading4 } from "./practice-reading-4";
import { practiceScience4 } from "./practice-science-4";
import { dailyEnglish } from "./daily-english";
import { dailyMath } from "./daily-math";
import { dailyReading } from "./daily-reading";
import { dailyScience } from "./daily-science";
import type { Pack } from "./types";

export { CATEGORIES, packQuestions, type Pack, type PackPassage, type PackQuestion } from "./types";

/** Built-in question packs an admin can load from Admin → Question packs. */
export const PACKS: readonly Pack[] = [diagMath, diagEnglish, diagReading, practiceEnglish1, practiceMath1, practiceReading1,
  practiceEnglish2, practiceMath2, practiceReading2, practiceScience1,
  practiceEnglish3, practiceMath3, practiceReading3,
  practiceEnglish4, practiceScience2,
  practiceMath4, practiceScience3,
  practiceMath5, practiceEnglish5, practiceReading4, practiceScience4,
  dailyEnglish, dailyMath, dailyReading, dailyScience];

/** Name-based UUID (v5 layout) so reloading a pack updates the same rows and keeps students' history. */
export async function stableId(name: string): Promise<string> {
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-1", new TextEncoder().encode(`act-ascend:${name}`))).slice(0, 16);
  hash[6] = (hash[6]! & 0x0f) | 0x50;
  hash[8] = (hash[8]! & 0x3f) | 0x80;
  const hex = [...hash].map((b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

const LETTER_INDEX = { A: 0, B: 1, C: 2, D: 3 } as const;

/** Database rows for a pack, in test order. */
export async function packRows(pack: Pack) {
  const passages: TablesInsert<"passages">[] = [];
  const questions: TablesInsert<"questions">[] = [];
  const passageIds = new Map<string, string>();
  for (const p of pack.passages ?? []) {
    const id = await stableId(`${pack.id}:${p.key}`);
    passageIds.set(p.key, id);
    passages.push({ id, subject: pack.subject, title: p.title, body: p.body, figure_url: p.figure ? `/figures/${p.figure}` : null, source_tag: pack.id });
  }
  const all = [...(pack.passages ?? []).flatMap((p) => p.questions.map((q) => ({ q, passage: p.key }))), ...(pack.questions ?? []).map((q) => ({ q, passage: undefined }))];
  for (const [position, { q, passage }] of all.entries()) {
    questions.push({
      id: await stableId(`${pack.id}:${q.key}`),
      subject: pack.subject,
      topic: q.topic,
      difficulty: q.difficulty,
      question_text: q.question,
      choices: q.choices,
      correct_index: LETTER_INDEX[q.answer],
      explanation: q.explanation,
      passage_id: passage ? (passageIds.get(passage) ?? null) : null,
      source_tag: pack.id,
      position,
      skill: q.skill,
      category: q.category,
      qtype: q.qtype,
      figure: q.figure ? `/figures/${q.figure}` : null,
    });
  }
  return { passages, questions };
}
