import type { TopicConfig } from "@/components/english/topic-page";
import { DiagramGeneratorService } from "@/lib/english/services/diagram-generator";

// Text and settings for the five topic pages. Explanations are original.

export const topics = {
  synonyms: {
    path: "/english/synonyms",
    title: "Synonyms",
    hindiTitle: "समानार्थी शब्द",
    intro: [
      "Synonyms are words with the same or nearly the same meaning. Every competitive exam asks you to pick the word closest in meaning to a given word.",
      "Two words can be synonyms without being interchangeable in every sentence. “Huge” and “vast” both mean very large, but we say a vast desert and a huge crowd more naturally than the other way round.",
      "Learn synonyms in groups: when you meet a new word, connect it to a word you already know. The diagram shows each word at the centre with its similar-meaning words around it.",
    ],
    tips: [
      "Read the question word in a sentence of your own first, then compare each option in the same sentence.",
      "Remove options that are opposites: examiners often place an antonym among the choices.",
      "Watch the part of speech. A noun's synonym is a noun.",
      "If two options look right, pick the one closest in strength: “dislike” is weaker than “abhor”.",
    ],
    filter: { kind: "word", has: "synonyms" },
    variant: "synonyms",
    practiceTopics: ["synonym"],
    diagramFor: DiagramGeneratorService.synonyms,
  },
  antonyms: {
    path: "/english/antonyms",
    title: "Antonyms",
    hindiTitle: "विलोम शब्द",
    intro: [
      "Antonyms are words with opposite meanings. Exams ask you to choose the word most opposite in meaning to the one given.",
      "Some antonyms are formed with prefixes (possible → impossible, honest → dishonest); most are separate words (abundant → scarce).",
      "The diagram puts similar words on one side and opposite words on the other, so you learn both at once.",
    ],
    tips: [
      "First recall the meaning of the given word, then think of its opposite before reading the options.",
      "Expect a synonym among the options as a trap.",
      "Check prefixes carefully: “in-”, “un-”, “dis-” and “mal-” often signal the opposite.",
      "Match the part of speech and the strength of the word.",
    ],
    filter: { kind: "word", has: "antonyms" },
    variant: "antonyms",
    practiceTopics: ["antonym"],
    diagramFor: DiagramGeneratorService.antonyms,
  },
  idioms: {
    path: "/english/idioms",
    title: "Idioms & Phrases",
    hindiTitle: "मुहावरे और लोकोक्तियाँ",
    intro: [
      "An idiom is a group of words whose meaning differs from the meanings of the separate words. “Break the ice” has nothing to do with ice.",
      "Each idiom here shows its word-for-word (literal) meaning beside its actual meaning, with an example in English and Hindi.",
      "Questions usually give the idiom in a sentence and ask for its meaning, so learn every idiom with an example.",
    ],
    tips: [
      "Do not translate word for word; the literal meaning is usually a trap option.",
      "Read the whole sentence: the context often tells you whether the meaning is positive or negative.",
      "Learn idioms in small themed groups (time, money, effort, secrets) to remember them longer.",
    ],
    filter: { kind: "idiom" },
    variant: "idioms",
    practiceTopics: ["idiom"],
    diagramFor: DiagramGeneratorService.idiom,
  },
  oneWord: {
    path: "/english/one-word",
    title: "One Word Substitution",
    hindiTitle: "एक शब्द में",
    intro: [
      "One word substitution replaces a phrase or description with a single word, for example “a person who loves books” → bibliophile.",
      "Many answers share roots: omni- (all), bio- (life), -cide (killing), -phile (lover of), -vorous (eating). Knowing the root often gives the answer.",
      "The diagram shows the description leading to the word and an example sentence.",
    ],
    tips: [
      "Spot the key idea in the description (all, many, killing, love, fear) and look for the matching root.",
      "Remove options of the wrong type, such as an adjective when the description is a person.",
      "Similar pairs are common traps: autobiography vs biography, omnipotent vs omniscient.",
    ],
    filter: { kind: "one_word" },
    variant: "one_word",
    practiceTopics: ["one_word"],
    diagramFor: DiagramGeneratorService.oneWord,
  },
  spelling: {
    path: "/english/spelling",
    title: "Spelling Correction",
    hindiTitle: "वर्तनी सुधार",
    intro: [
      "Spelling questions show four versions of a word and ask for the correct one, or ask you to find the misspelt word in a sentence.",
      "Most mistakes come from double letters (accommodate, embarrass), silent letters (rhythm) and ie/ei (receive, believe).",
      "The diagram puts the correct spelling at the centre with the common wrong spellings crossed out.",
    ],
    tips: [
      "Say the word slowly in syllables: ac-com-mo-date.",
      "Remember rules with exceptions: i before e except after c (believe, receive), but foreign, seize.",
      "Look for doubled consonants first; they are the most common trap.",
    ],
    filter: { kind: "spelling" },
    variant: "spelling",
    practiceTopics: ["spelling"],
    diagramFor: DiagramGeneratorService.spelling,
  },
} satisfies Record<string, TopicConfig>;
