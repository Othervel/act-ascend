import { describe, expect, it } from "vitest";
import {
  activeDays, assembleSession, calibration, classifyMistake, compositeEstimate, dueReviews, followUpFor, freshTries, insertFollowUp, interleave,
  learnAttempts, masteryNeeds, mistakeProfile, planSession, recentlyMastered, reviewForecast, reviewSchedule, sectionEstimates, stepUp, studyMinutes,
  suggestMistake, testScore, topicMastery, type LearnAttempt, type PlanQuestion,
} from "@/lib/learning";
import { rawToScale } from "@/lib/sections";

/** Local time, so day boundaries don't depend on the machine's time zone. */
const t = (day: number, hour = 9, min = 0) => new Date(2026, 0, day, hour, min).toISOString();
const a = (o: Partial<LearnAttempt> & { correct: boolean }): LearnAttempt => ({
  question_id: "q1", created_at: t(10), time: 40, subject: "math", topic: "Algebra", difficulty: "medium", selected: 0, ...o,
});
const many = (n: number, o: Partial<LearnAttempt> & { correct: boolean }, start = 1) =>
  Array.from({ length: n }, (_, k) => a({ question_id: `q${start + k}`, created_at: t(10, 9, k), ...o }));

describe("learnAttempts", () => {
  it("flattens query rows and skips rows without a question", () => {
    const rows = [
      { question_id: "x", correct: true, created_at: t(1), time_spent_sec: 30, selected_index: 2, mode: "untimed", questions: { subject: "math", topic: "Algebra", difficulty: "easy" } },
      { question_id: null, correct: false, created_at: t(1) },
    ];
    expect(learnAttempts(rows)).toEqual([{ question_id: "x", correct: true, created_at: t(1), time: 30, selected: 2, mode: "untimed", confidence: undefined, mistake: undefined, subject: "math", topic: "Algebra", difficulty: "easy" }]);
  });
});

it("counts at most ten minutes for one question", () => {
  expect(learnAttempts([{ question_id: "x", correct: true, created_at: t(1), time_spent_sec: 3 * 3600 }])[0]?.time).toBe(600);
});

describe("freshTries", () => {
  const tries = (...list: [day: number, correct: boolean, confidence?: number][]) =>
    freshTries(list.map(([day, correct, confidence], k) => a({ correct, confidence, created_at: t(day, 9, k) }))).map((x) => new Date(x.created_at).getDate());
  it("counts the first try, then a repeat only after its gap", () => {
    expect(tries([1, false], [1, true], [1, true])).toEqual([1]);
    expect(tries([1, false], [1, true], [2, true], [3, true], [5, true], [6, true])).toEqual([1, 2, 5]);
    expect(tries([1, true], [2, true], [4, true])).toEqual([1, 4]);
  });
  it("starts over after a miss and doesn't stretch the gap for a guess", () => {
    expect(tries([1, true], [4, true], [11, false], [12, true])).toEqual([1, 4, 11, 12]);
    expect(tries([1, true, 1], [2, true, 1], [3, true, 1])).toEqual([1, 2, 3]);
  });
  it("keeps every score the same when a set is redone right away", () => {
    const first = ["english", "math", "reading"].flatMap((subject, s) => Array.from({ length: 10 }, (_, k) => a({ question_id: `${subject}${k}`, subject, topic: "Algebra", correct: k < 3, created_at: t(10, 9 + s, k) })));
    const redo = first.filter((x) => !x.correct).map((x) => ({ ...x, correct: true, created_at: new Date(Date.parse(x.created_at) + 4 * 3600_000).toISOString() }));
    const score = (list: LearnAttempt[]) => compositeEstimate(sectionEstimates(list));
    expect(score([...first, ...redo])).toEqual(score(first));
    expect(topicMastery([...first, ...redo]).map((m) => m.score)).toEqual(topicMastery(first).map((m) => m.score));
    const nextDay = redo.map((x) => ({ ...x, created_at: t(11) }));
    expect(score([...first, ...nextDay])!.score).toBeGreaterThan(score(first)!.score);
  });
});

describe("mistakes", () => {
  it("prefers the student's tag, then the clock, then pace, and won't guess otherwise", () => {
    expect(classifyMistake(a({ correct: false, mistake: "misread", selected: null }))).toEqual({ kind: "misread", source: "tag" });
    expect(classifyMistake(a({ correct: false, selected: null }))).toEqual({ kind: "time", source: "clock" });
    expect(classifyMistake(a({ correct: false, time: 10 }))).toEqual({ kind: "careless", source: "pace" });
    expect(classifyMistake(a({ correct: false, time: 60 }))).toBeNull();
    expect(classifyMistake(a({ correct: true, mistake: "concept" }))).toBeNull();
    expect(classifyMistake(a({ correct: false, mistake: "nonsense", time: 60 }))).toBeNull();
  });
  it("suggests a tag right after a miss", () => {
    expect(suggestMistake({ selected: null, time: 67, subject: "math" })).toBe("time");
    expect(suggestMistake({ selected: 1, time: 5, subject: "math" })).toBe("careless");
    expect(suggestMistake({ selected: 1, time: 50, subject: "math", confidence: 3 })).toBe("concept");
    expect(suggestMistake({ selected: 1, time: 50, subject: "math", confidence: 1 })).toBeNull();
  });
  it("counts causes and names the most common", () => {
    const p = mistakeProfile([
      a({ correct: false, mistake: "concept" }), a({ correct: false, mistake: "concept" }), a({ correct: false, selected: null }),
      a({ correct: false, time: 60 }), a({ correct: true }),
    ]);
    expect(p).toMatchObject({ missed: 4, classified: 3, tagged: 2, top: "concept" });
    expect(p.counts.time).toBe(1);
    expect(mistakeProfile([]).top).toBeNull();
  });
});

describe("calibration", () => {
  it("needs enough rated answers before judging", () => {
    expect(calibration(many(5, { correct: false, confidence: 3 })).verdict).toBeNull();
  });
  it("spots overconfidence, underconfidence and a good match", () => {
    expect(calibration(many(10, { correct: false, confidence: 3 })).verdict).toBe("overconfident");
    expect(calibration([...many(10, { correct: true, confidence: 1 })]).verdict).toBe("underconfident");
    const good = calibration([...many(9, { correct: true, confidence: 3 }), a({ correct: false, confidence: 3 })]);
    expect(good.verdict).toBe("calibrated");
    expect(good.levels[0]).toMatchObject({ label: "Sure", answered: 10, right: 9, pct: 90 });
    expect(good.rated).toBe(10);
  });
});

describe("topicMastery", () => {
  const algebra = (list: LearnAttempt[]) => topicMastery(list).find((m) => m.subject === "math" && m.topic === "Algebra")!;
  it("lists every topic, untouched ones as not started", () => {
    const all = topicMastery([]);
    expect(all.length).toBeGreaterThan(15);
    expect(all.every((m) => m.level === "new" && m.score === 50)).toBe(true);
  });
  it("needs ten answers and a strong recent run to call a topic mastered", () => {
    expect(algebra(many(9, { correct: true })).level).toBe("proficient");
    expect(algebra(many(10, { correct: true })).level).toBe("mastered");
    expect(algebra(many(3, { correct: true })).level).toBe("started");
    expect(masteryNeeds(algebra(many(3, { correct: true })))).toBe("2 more to rate it");
    expect(masteryNeeds(algebra(many(9, { correct: true })))).toBe("1 more to master it");
    expect(masteryNeeds(algebra(many(12, { correct: true })))).toBeNull();
  });
  it("gives a topic the level its shown score says", () => {
    // Every mix of right and wrong over 5 to 12 answers.
    for (let n = 5; n <= 12; n++) for (let bits = 0; bits < 2 ** n; bits += 3) {
      const m = algebra(Array.from({ length: n }, (_, k) => a({ question_id: `q${k}`, created_at: t(10, 9, k), correct: Boolean((bits >> k) & 1) })));
      expect(m.level === "learning").toBe(m.score < 60);
    }
  });
  it("weighs recent answers more than old ones", () => {
    const oldWrong = [...many(5, { correct: false, created_at: t(1) }), ...many(5, { correct: true, created_at: t(9) }, 10)];
    const oldRight = [...many(5, { correct: true, created_at: t(1) }), ...many(5, { correct: false, created_at: t(9) }, 10)];
    expect(algebra(oldWrong).score).toBeGreaterThan(algebra(oldRight).score);
  });
  it("credits hard questions more than easy ones", () => {
    const hard = [...many(4, { correct: true, difficulty: "hard" }), ...many(4, { correct: false, difficulty: "easy" }, 10)];
    const easy = [...many(4, { correct: true, difficulty: "easy" }), ...many(4, { correct: false, difficulty: "hard" }, 10)];
    expect(algebra(hard).score).toBeGreaterThan(algebra(easy).score);
  });
  it("reports topics mastered in the last two weeks only", () => {
    const now = new Date(2026, 0, 30).getTime();
    const fresh = many(10, { correct: true, created_at: t(25) });
    expect(recentlyMastered(fresh, now).map((m) => m.topic)).toEqual(["Algebra"]);
    const old = many(10, { correct: true, created_at: t(2) });
    expect(recentlyMastered(old, now)).toEqual([]);
  });
});

describe("score estimate", () => {
  it("maps raw fractions to the 1–36 scale", () => {
    expect(rawToScale(0)).toBe(1);
    expect(rawToScale(0.5)).toBe(20);
    expect(rawToScale(1)).toBe(36);
    expect(rawToScale(2)).toBe(36);
  });
  it("needs ten answers in a section", () => {
    expect(sectionEstimates(many(4, { correct: true }))).toEqual([]);
    expect(sectionEstimates(many(5, { correct: true }))).toHaveLength(1);
  });
  it("rises with accuracy and difficulty, and narrows with more answers", () => {
    const score = (list: LearnAttempt[]) => sectionEstimates(list)[0]!;
    const half = score([...many(10, { correct: true }), ...many(10, { correct: false }, 20)]);
    const most = score([...many(16, { correct: true }), ...many(4, { correct: false }, 20)]);
    expect(most.score).toBeGreaterThan(half.score);
    expect(score(many(20, { correct: true, difficulty: "hard" })).score).toBeGreaterThan(score(many(20, { correct: true, difficulty: "easy" })).score);
    expect(half.low).toBeLessThanOrEqual(half.score);
    expect(half.high).toBeGreaterThanOrEqual(half.score);
    const big = score([...many(40, { correct: true }), ...many(40, { correct: false }, 100)]);
    expect(big.high - big.low).toBeLessThan(half.high - half.low);
  });
  it("averages a composite only when English, Math and Reading all have one", () => {
    const math = many(12, { correct: true });
    expect(compositeEstimate(sectionEstimates(math))).toBeNull();
    const all = [...math, ...many(12, { correct: true, subject: "english" }, 50), ...many(12, { correct: true, subject: "reading" }, 80)];
    const c = compositeEstimate(sectionEstimates(all))!;
    expect(c.score).toBeGreaterThan(25);
    expect(c.low).toBeLessThanOrEqual(c.score);
  });
});

describe("spaced review", () => {
  const item = (list: LearnAttempt[]) => reviewSchedule(list)[0];
  it("schedules a miss for the next day", () => {
    const r = item([a({ correct: false, created_at: t(10) })])!;
    expect(r.box).toBe(1);
    expect(r.due).toBe(new Date(2026, 0, 11).getTime());
  });
  it("doesn't move a question up when it's answered again before it's due", () => {
    const r = item([a({ correct: false, created_at: t(10, 9) }), a({ correct: true, created_at: t(10, 10) })])!;
    expect(r).toMatchObject({ box: 1, due: new Date(2026, 0, 11).getTime() });
  });
  it("moves up a box and spaces out after a right answer on the due day", () => {
    const r = item([a({ correct: false, created_at: t(10) }), a({ correct: true, created_at: t(11) })])!;
    expect(r).toMatchObject({ box: 2, due: new Date(2026, 0, 14).getTime() });
  });
  it("keeps a guessed answer in its box", () => {
    const r = item([a({ correct: false, created_at: t(10) }), a({ correct: true, confidence: 1, created_at: t(11) })])!;
    expect(r).toMatchObject({ box: 1, due: new Date(2026, 0, 12).getTime() });
  });
  it("leaves questions out that were answered right without guessing, and takes in lucky guesses", () => {
    expect(reviewSchedule([a({ correct: true })])).toEqual([]);
    expect(item([a({ correct: true, confidence: 1 })])?.box).toBe(1);
  });
  it("graduates a question after the last box, and a later miss brings it back", () => {
    const days = [10, 11, 14, 21, 37, 72];
    const climb = [a({ correct: false, created_at: t(days[0]!) }), ...days.slice(1).map((d) => a({ correct: true, created_at: t(d) }))];
    expect(reviewSchedule(climb)).toEqual([]);
    expect(item([...climb, a({ correct: false, created_at: t(80) })])).toMatchObject({ box: 1, lapses: 2 });
  });
  it("puts misunderstandings first, then the most-missed questions", () => {
    const list = [
      a({ question_id: "plain", correct: false, created_at: t(1) }),
      a({ question_id: "twice", correct: false, created_at: t(1) }), a({ question_id: "twice", correct: false, created_at: t(3) }),
      a({ question_id: "sure", correct: false, confidence: 3, created_at: t(5) }),
      a({ question_id: "later", correct: false, created_at: t(20) }),
    ];
    const now = new Date(2026, 0, 10).getTime();
    expect(dueReviews(reviewSchedule(list), now).map((r) => r.question_id)).toEqual(["sure", "twice", "plain"]);
    const forecast = reviewForecast(reviewSchedule(list), 7, now);
    expect(forecast[0]!.count).toBe(3);
    expect(forecast.reduce((n, d) => n + d.count, 0)).toBe(3);
  });
});

describe("last look before the test", () => {
  // Climbed to the 16-day box on Jan 21, so next due Feb 6.
  const list = [a({ correct: false, created_at: t(10) }), ...[11, 14, 21].map((d) => a({ correct: true, created_at: t(d) }))];
  const now = new Date(2026, 0, 22).getTime();
  const due = (test: string | null, at = now) => reviewSchedule(list, test, at)[0]!.due;
  it("pulls a review that would fall after the test to five days before it", () => {
    expect(due("2026-02-01")).toBe(new Date(2026, 0, 27).getTime());
  });
  it("leaves reviews alone when they already fit, the test has passed, or there's no date", () => {
    const usual = new Date(2026, 1, 6).getTime();
    expect([due("2026-03-01"), due("2026-01-15"), due(null)]).toEqual([usual, usual, usual]);
  });
});

describe("planSession", () => {
  it("caps reviews at 40% and focuses on the weakest started topics at a matching difficulty", () => {
    const list = [
      ...Array.from({ length: 8 }, (_, k) => a({ question_id: `m${k}`, correct: false, created_at: t(1, 9, k) })),
      ...many(6, { correct: false, topic: "Geometry" }, 30),
      ...many(6, { correct: true, topic: "Functions" }, 40),
    ];
    const plan = planSession(list, { count: 10, subject: "math", now: new Date(2026, 0, 20).getTime() });
    expect(plan.reviews).toHaveLength(4);
    expect(plan.focus[0]).toMatchObject({ topic: "Algebra", reason: "weak", difficulty: "easy" });
    expect(plan.focus.map((f) => f.topic)).toContain("Geometry");
    expect(plan.focus.every((f) => f.subject === "math")).toBe(true);
  });
  it("spreads a brand-new student across sections", () => {
    const plan = planSession([], { count: 10, subject: "all" });
    expect(plan.focus.map((f) => f.subject).sort()).toEqual(["english", "math", "reading"]);
    expect(plan.focus.every((f) => f.reason === "new" && f.difficulty === "medium")).toBe(true);
  });
});

describe("assembleSession", () => {
  const q = (id: string, topic: string, difficulty = "medium", passage_id: string | null = null, subject = "math", position = 0): PlanQuestion => ({ id, topic, difficulty, passage_id, subject, position });
  it("interleaves topics, keeps passages together and fills the count", () => {
    const plan = { reviews: [], focus: [
      { subject: "math" as const, topic: "Algebra", difficulty: "medium" as const, reason: "weak" as const, score: 40 },
      { subject: "math" as const, topic: "Geometry", difficulty: "medium" as const, reason: "weak" as const, score: 45 },
      { subject: "reading" as const, topic: "Inferences", difficulty: "medium" as const, reason: "weak" as const, score: 45 },
    ] };
    const cands = [
      ...Array.from({ length: 6 }, (_, k) => q(`a${k}`, "Algebra")),
      ...Array.from({ length: 6 }, (_, k) => q(`g${k}`, "Geometry")),
      q("r1", "Inferences", "medium", "P", "reading", 1), q("r2", "Inferences", "medium", "P", "reading", 2), q("r3", "Inferences", "medium", "P", "reading", 3),
    ];
    const { questions, pool } = assembleSession(plan, [], cands, 9, new Set(), () => 0);
    expect(questions).toHaveLength(9);
    expect(new Set(questions.map((x) => x.id)).size).toBe(9);
    expect(questions[0]!.topic).not.toBe(questions[1]!.topic);
    const ri = questions.findIndex((x) => x.id === "r1");
    expect(questions.slice(ri, ri + 3).map((x) => x.id)).toEqual(["r1", "r2", "r3"]);
    expect(pool.some((x) => questions.includes(x))).toBe(false);
  });
  it("puts due reviews in, prefers the target difficulty and avoids questions seen lately", () => {
    const plan = { reviews: [{ question_id: "rev", subject: "math", topic: "Algebra", box: 1, due: 0, lapses: 1, misconception: false, lastAt: 0 }], focus: [
      { subject: "math" as const, topic: "Algebra", difficulty: "hard" as const, reason: "weak" as const, score: 80 },
    ] };
    const cands = [q("e1", "Algebra", "easy"), q("h1", "Algebra", "hard"), q("h2", "Algebra", "hard"), q("seen", "Algebra", "hard")];
    const { questions } = assembleSession(plan, [q("rev", "Algebra")], cands, 3, new Set(["seen"]), () => 0);
    expect(questions.map((x) => x.id).sort()).toEqual(["h1", "h2", "rev"]);
  });
});

describe("in-session adaptation", () => {
  const q = (id: string, topic = "Algebra", difficulty = "medium", passage_id: string | null = null, skill: string | null = null): PlanQuestion => ({ id, subject: "math", topic, difficulty, passage_id, skill });
  it("follows a miss with a same-skill question that is no harder", () => {
    const missed = q("m", "Algebra", "medium", null, "slope");
    const pool = [q("hard", "Algebra", "hard", null, "slope"), q("other", "Algebra", "medium"), q("same", "Algebra", "easy", null, "slope"), q("geo", "Geometry", "easy")];
    expect(followUpFor(missed, pool, new Set())?.id).toBe("same");
    expect(followUpFor(missed, pool, new Set(["same"]))?.id).toBe("other");
    expect(followUpFor(q("x", "Trigonometry"), pool, new Set())).toBeNull();
  });
  it("places a follow-up three later and never inside a passage", () => {
    const list = [q("0"), q("1"), q("2", "Algebra", "medium", "P"), q("3", "Algebra", "medium", "P"), q("4")];
    expect(insertFollowUp(list, 0, q("f")).map((x) => x.id)).toEqual(["0", "1", "2", "3", "f", "4"]);
    // Inside a passage, it waits until the passage is done.
    expect(insertFollowUp(list, 2, q("f")).map((x) => x.id)).toEqual(["0", "1", "2", "3", "f", "4"]);
  });
  it("steps up after three right in a row on a topic", () => {
    const list = [q("0"), q("1"), q("2"), q("3")];
    const pool = [q("hard", "Algebra", "hard")];
    const right = [{ topic: "Algebra", correct: true }, { topic: "Algebra", correct: true }, { topic: "Algebra", correct: true }];
    expect(stepUp(list, 2, pool, new Set(), right)?.map((x) => x.id)).toEqual(["0", "1", "2", "hard"]);
    expect(stepUp(list, 2, pool, new Set(), right.slice(1))).toBeNull();
    expect(stepUp(list, 2, pool, new Set(["hard"]), right)).toBeNull();
  });
  it("interleaves round-robin", () => {
    expect(interleave<number | string>([[1, 2, 3], ["a"], [10, 20]])).toEqual([1, "a", 10, 2, 20, 3]);
  });
});

describe("habits", () => {
  it("counts practice days and minutes in the window", () => {
    const now = new Date(2026, 0, 10, 20).getTime();
    const list = [a({ correct: true, created_at: t(10), time: 90 }), a({ correct: true, created_at: t(10, 11), time: 30 }), a({ correct: true, created_at: t(4), time: 60 }), a({ correct: true, created_at: t(2), time: 600 })];
    expect(activeDays(list, 7, now)).toBe(2);
    expect(studyMinutes(list, 7, now)).toBe(3);
  });
});

describe("testScore", () => {
  const rows = (session_id: string | null, day: number, right: number) => ["english", "math", "reading"].flatMap((subject) =>
    Array.from({ length: 5 }, (_, k) => ({ question_id: `${subject}-${day}-${k}`, correct: k < right, created_at: t(day, 9, k), session_id, questions: { subject, topic: "Algebra", difficulty: "medium" } })));
  const quick = { id: "s1", type: "diagnostic", subject: null, finished_at: t(10, 10), score_json: { composite: 1 } };
  it("shows a quick check's estimate as it stood when the check ended", () => {
    const check = rows("s1", 10, 1);
    const then = compositeEstimate(sectionEstimates(learnAttempts(check)))!.score;
    expect(testScore(quick, check)).toBe(then);
    expect(testScore(quick, [...rows(null, 12, 5), ...check])).toBe(then);
    expect(testScore(quick, [])).toBeNull();
  });
  it("keeps the score of a longer test and of one section", () => {
    expect(testScore({ ...quick, type: "full_test", score_json: { composite: 24 } }, rows("s1", 10, 1))).toBe(24);
    expect(testScore({ ...quick, subject: "science", score_json: { composite: null, sections: [{ score: 21 }] } }, [])).toBe(21);
  });
});
