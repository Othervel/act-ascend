// Question-bank diversity audit: topics, difficulty, question types, answer letters and skill repetition per pack.
// Run: bun scripts/audit-packs.ts
import { PACKS, packQuestions } from "../src/content/packs";

const tally = (xs: string[]) => {
  const m: Record<string, number> = {};
  for (const x of xs) m[x] = (m[x] ?? 0) + 1;
  return Object.entries(m).sort((a, b) => b[1] - a[1]);
};
const show = (xs: string[]) => tally(xs).map(([k, v]) => `${k} ${v}`).join(", ");

for (const p of PACKS) {
  const qs = packQuestions(p);
  const top = tally(qs.map((q) => q.skill ?? "?"))[0]!;
  console.log(`## ${p.title} (${qs.length})`);
  console.log(`topics: ${show(qs.map((q) => q.topic))}`);
  console.log(`difficulty: ${show(qs.map((q) => q.difficulty))}`);
  console.log(`types: ${show(qs.map((q) => q.qtype ?? "?"))}`);
  console.log(`answers: ${show(qs.map((q) => String(q.answer)))}`);
  const longest = qs.filter((q) => q.choices.every((c, i) => i === "ABCD".indexOf(q.answer) || c.length < q.choices["ABCD".indexOf(q.answer)]!.length)).length;
  console.log(`right answer is the longest choice: ${Math.round((100 * longest) / qs.length)}% (chance is about 25%)`);
  console.log(`skills: ${new Set(qs.map((q) => q.skill)).size} distinct; most repeated "${top[0]}" ${top[1]} (${Math.round((100 * top[1]) / qs.length)}%)\n`);
}
