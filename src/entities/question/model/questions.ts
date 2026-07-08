import { getAge } from "@/shared/config/celebration";
import { questionSchema, type Question } from "./types";

/**
 * A short, affectionate quiz "about us". Edit freely — every entry is validated
 * at module load so a malformed question fails fast instead of at runtime.
 */
const rawQuestions: Question[] = [
  {
    id: "age",
    prompt: "How many candles are we lighting this year?",
    options: [
      `${getAge() - 1}`,
      `${getAge()}`,
      `${getAge() + 1}`,
      "A lady never tells",
    ],
    correctIndex: 1,
    funFact: "Every single one of them suits you.",
  },
  {
    id: "field",
    prompt: "What does the brightest mind in the room study?",
    options: [
      "Computer Science",
      "Political Science",
      "Marine Biology",
      "Magic",
    ],
    correctIndex: 1,
    funFact: "Future-shaping decisions are basically your hobby.",
  },
  {
    id: "university",
    prompt: "Which university is lucky to have you?",
    options: [
      "MIT",
      "Sorbonne",
      "HSE University",
      "Stanford University",
      "Sciences Po",
    ],
    correctIndex: 2,
    funFact: "Higher School of Economics — and you make it look easy.",
  },
  {
    id: "dream",
    prompt: "Where is the next big chapter taking us?",
    options: [
      "Stay in Russia 🇷🇺",
      "The USA 🇺🇸",
      "Germany 🇩🇪",
      "France 🇫🇷",
    ],
    correctIndex: 2,
    optionNotes: [
      "No, no — don’t stay here. Go grow and thrive in a free country.",
      "Too expensive, too polarized — you don’t love this country, or Trump.",
      "The perfect choice — and you’re going to do amazing things there!",
      "Hmm, it’s pricey here — and Germany is closer and better anyway.",
    ],
    funFact: "A master’s degree abroad — I can’t wait to cheer you on.",
  },
  {
    id: "bike",
    prompt: "What kind of bike has she been dreaming of buying?",
    options: [
      "A road bike — or a fixie / single-speed",
      "A mountain bike",
      "A beach cruiser",
      "A folding commuter",
    ],
    correctIndex: 0,
    funFact: "Road bike or fixed-gear — either way, built for speed. 🚲",
  },
  {
    id: "cartoon",
    prompt: "Which cartoon character does she adore?",
    options: ["Garfield", "Snoopy", "Hello Kitty", "Winnie the Pooh"],
    correctIndex: 1,
    funFact: "Snoopy, always. The coolest beagle in the comics. 🐶",
  },
  {
    id: "treat",
    prompt: "Which treat could she never, ever say no to?",
    options: ["Strawberries", "Dark chocolate", "Salted caramel", "Mango"],
    correctIndex: 0,
    funFact: "Strawberries — an absolutely unstoppable obsession. 🍓",
  },
  {
    id: "us",
    prompt: "What is the correct amount that you are loved?",
    options: ["A little", "A lot", "To the moon and back", "Infinitely"],
    correctIndex: 3,
    funFact: "No upper bound. Sorry, that’s just math.",
  },
];

export const QUESTIONS: readonly Question[] = rawQuestions.map((q) =>
  questionSchema.parse(q),
);
