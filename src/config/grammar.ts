/** English study-tool rules, keyed by the English topics in TOPICS. Reference notes only, never practice questions. */
export type GrammarRule = { name: string; rule: string; example: string };

export const GRAMMAR_RULES: Record<string, GrammarRule[]> = {
  "Grammar and Usage": [
    { name: "Subject-verb agreement", rule: "A verb matches its subject in number. Ignore phrases between them, such as \"of the books\".", example: "The box of old letters sits in the attic." },
    { name: "Pronoun agreement", rule: "A pronoun matches the noun it replaces in number. \"Each\", \"everyone\" and \"anybody\" are singular.", example: "Each student brought a notebook to class." },
    { name: "Pronoun case", rule: "Use subject pronouns (I, he, she, we, they, who) as subjects and object pronouns (me, him, her, us, them, whom) as objects, including after prepositions.", example: "The coach gave the award to Maya and me." },
    { name: "Its and it's", rule: "\"It's\" always means \"it is\" or \"it has\". \"Its\" shows possession.", example: "The team lost its first game, but it's still confident." },
    { name: "Verb tense consistency", rule: "Keep verbs in the same tense unless the time of the action changes.", example: "She opened the door and walked inside." },
    { name: "Comparatives and superlatives", rule: "Use -er or \"more\" to compare two things and -est or \"most\" for three or more.", example: "Of the two routes, this one is shorter." },
    { name: "Adjectives and adverbs", rule: "Adjectives describe nouns. Adverbs describe verbs, adjectives and other adverbs, and often end in -ly.", example: "He spoke quietly during the quiet scene." },
  ],
  Punctuation: [
    { name: "Semicolons", rule: "A semicolon joins two complete sentences. Both sides must stand alone.", example: "The rain stopped; the game resumed." },
    { name: "Colons", rule: "A colon follows a complete sentence and introduces a list, an explanation or a quotation.", example: "She packed three things: a map, water and a flashlight." },
    { name: "Commas with FANBOYS", rule: "Use a comma before for, and, nor, but, or, yet or so when it joins two complete sentences.", example: "The museum was closed, so we went to the park." },
    { name: "Nonessential clauses", rule: "Set off extra information with a pair of commas, dashes or parentheses. Use the same mark on both sides.", example: "My sister, who lives in Ohio, is visiting next week." },
    { name: "Apostrophes", rule: "Singular possessive adds 's. Plural possessive ending in s adds only an apostrophe.", example: "The dog's leash hung beside the students' backpacks." },
    { name: "No comma between subject and verb", rule: "Never separate a subject from its verb, or a verb from its object, with a single comma.", example: "The players on the bench cheered loudly." },
  ],
  "Sentence Structure": [
    { name: "Run-ons and comma splices", rule: "Two complete sentences cannot be joined by a comma alone. Use a period, a semicolon, or a comma with a FANBOYS word.", example: "The bus was late. We walked to school." },
    { name: "Fragments", rule: "A sentence needs a subject and a main verb and must express a complete thought.", example: "Because the lights went out, the show was delayed." },
    { name: "Modifier placement", rule: "Put a modifier next to the word it describes. An opening phrase describes the subject that follows it.", example: "Running for the train, Leo dropped his keys." },
    { name: "Parallel structure", rule: "Items in a list or comparison take the same grammatical form.", example: "She likes hiking, swimming and reading." },
  ],
  Organization: [
    { name: "Transitions", rule: "Pick the transition that matches the logic: contrast (however), cause (therefore), addition (moreover), example (for instance).", example: "The plan was costly. However, it saved time." },
    { name: "Topic sentences", rule: "A paragraph's first sentence introduces what the paragraph is about and links it to the one before.", example: "Bees matter for more than honey." },
    { name: "Sentence order", rule: "Place a sentence where it follows logically from the one before it and leads into the one after.", example: "First the dough rises. Then it is shaped and baked." },
  ],
  "Rhetorical Skills": [
    { name: "Conciseness", rule: "When choices say the same thing, the shortest one that keeps the meaning is usually right. Cut repeated ideas.", example: "The meeting was brief." },
    { name: "Relevance", rule: "Add or keep a sentence only if it supports the paragraph's main point.", example: "In a paragraph on solar costs, keep the price figures and cut the inventor's biography." },
    { name: "Purpose questions", rule: "When asked whether a writer achieved a goal, compare the passage to that exact goal, not to what is merely true.", example: "An essay listing one city's parks does not compare parks across the country." },
    { name: "Tone and style", rule: "Match the passage's tone. Avoid slang in formal writing and overly stiff words in casual writing.", example: "The results were surprising." },
  ],
};
