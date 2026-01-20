
import { Game, GameType, GameCategory } from './types';

export const GAMES_DATA: Game[] = [
  // GRAMMAR GAMES
  {
    id: 'g1',
    title: 'Present Perfect Meadows',
    description: 'Fill in the blanks with the correct present perfect form.',
    type: GameType.FILL_BLANKS,
    category: GameCategory.GRAMMAR,
    difficulty: 'Easy',
    themeColor: 'bg-emerald-50',
    content: {
      questions: [
        { sentence: "I ___ (see) that bird before.", answer: "have seen", options: ["have saw", "have seen", "seen"] },
        { sentence: "She ___ (finish) her book.", answer: "has finished", options: ["have finished", "has finished", "is finished"] },
        { sentence: "We ___ (be) to Japan twice.", answer: "have been", options: ["has been", "have been", "were"] }
      ]
    }
  },
  {
    id: 'g2',
    title: 'Preposition River',
    description: 'Flow through the river by choosing correct prepositions.',
    type: GameType.QUIZ,
    category: GameCategory.GRAMMAR,
    difficulty: 'Medium',
    themeColor: 'bg-blue-50',
    content: {
      questions: [
        { question: "The book is ___ the table.", answer: "on", options: ["at", "in", "on"] },
        { question: "I'll meet you ___ noon.", answer: "at", options: ["at", "in", "on"] },
        { question: "She lives ___ Paris.", answer: "in", options: ["at", "in", "on"] }
      ]
    }
  },
  {
    id: 'g3',
    title: 'Active/Passive Winds',
    description: 'Identify if the sentence is Active or Passive.',
    type: GameType.QUIZ,
    category: GameCategory.GRAMMAR,
    difficulty: 'Medium',
    themeColor: 'bg-indigo-50',
    content: {
      questions: [
        { question: "The cake was eaten by him.", answer: "Passive", options: ["Active", "Passive"] },
        { question: "She wrote a letter.", answer: "Active", options: ["Active", "Passive"] },
        { question: "A song is being sung.", answer: "Passive", options: ["Active", "Passive"] }
      ]
    }
  },
  {
    id: 'g4',
    title: 'Modal Verbs Forest',
    description: 'Help the forest animals choose the right modal verbs.',
    type: GameType.FILL_BLANKS,
    category: GameCategory.GRAMMAR,
    difficulty: 'Easy',
    themeColor: 'bg-green-50',
    content: {
      questions: [
        { sentence: "You ___ brush your teeth.", answer: "should", options: ["can", "should", "might"] },
        { sentence: "I ___ speak French.", answer: "can", options: ["can", "should", "must"] },
        { sentence: "It ___ rain today.", answer: "might", options: ["must", "might", "shall"] }
      ]
    }
  },
  {
    id: 'g5',
    title: 'Article Clouds',
    description: 'A, An, or The? Drift through the sky to find out.',
    type: GameType.FILL_BLANKS,
    category: GameCategory.GRAMMAR,
    difficulty: 'Easy',
    themeColor: 'bg-sky-50',
    content: {
      questions: [
        { sentence: "He is ___ honest man.", answer: "an", options: ["a", "an", "the"] },
        { sentence: "I saw ___ eagle yesterday.", answer: "an", options: ["a", "an", "the"] },
        { sentence: "Look at ___ moon!", answer: "the", options: ["a", "an", "the"] }
      ]
    }
  },

  // VOCABULARY GAMES
  {
    id: 'v1',
    title: 'Synonym Bloom',
    description: 'Match the flowers with their synonyms.',
    type: GameType.MATCHING,
    category: GameCategory.VOCABULARY,
    difficulty: 'Easy',
    themeColor: 'bg-rose-50',
    content: {
      pairs: [
        { left: "Happy", right: "Joyful" },
        { left: "Big", right: "Large" },
        { left: "Small", right: "Tiny" },
        { left: "Fast", right: "Quick" }
      ]
    }
  },
  {
    id: 'v2',
    title: 'Antonym Depths',
    description: 'Find the opposites in the deep blue ocean.',
    type: GameType.MATCHING,
    category: GameCategory.VOCABULARY,
    difficulty: 'Medium',
    themeColor: 'bg-cyan-50',
    content: {
      pairs: [
        { left: "Hot", right: "Cold" },
        { left: "Bright", right: "Dull" },
        { left: "Deep", right: "Shallow" },
        { left: "Soft", right: "Hard" }
      ]
    }
  },
  {
    id: 'v3',
    title: 'Garden of Idioms',
    description: 'Plant the seeds of understanding for common idioms.',
    type: GameType.QUIZ,
    category: GameCategory.VOCABULARY,
    difficulty: 'Hard',
    themeColor: 'bg-orange-50',
    content: {
      questions: [
        { question: "What does 'Piece of cake' mean?", answer: "Very easy", options: ["A snack", "Very easy", "Hard work"] },
        { question: "What does 'Break a leg' mean?", answer: "Good luck", options: ["Get hurt", "Good luck", "Dance well"] }
      ]
    }
  },
  {
    id: 'v4',
    title: 'Ocean Scramble',
    description: 'Unscramble these marine-themed words.',
    type: GameType.SCRAMBLE,
    category: GameCategory.VOCABULARY,
    difficulty: 'Easy',
    themeColor: 'bg-blue-100',
    content: {
      words: ["Dolphin", "Whale", "Coral", "Beach"]
    }
  },
  {
    id: 'v5',
    title: 'Nature Roots',
    description: 'Learn words derived from Greek or Latin roots.',
    type: GameType.QUIZ,
    category: GameCategory.VOCABULARY,
    difficulty: 'Hard',
    themeColor: 'bg-amber-50',
    content: {
      questions: [
        { question: "What does 'Bio' mean?", answer: "Life", options: ["Life", "Earth", "Water"] },
        { question: "What does 'Geo' mean?", answer: "Earth", options: ["Star", "Life", "Earth"] }
      ]
    }
  },

  // SPELLING GAMES
  {
    id: 's1',
    title: 'Misty Mountains',
    description: 'Unscramble spelling words hidden in the mist.',
    type: GameType.SCRAMBLE,
    category: GameCategory.SPELLING,
    difficulty: 'Medium',
    themeColor: 'bg-slate-50',
    content: {
      words: ["Mountain", "Climb", "Summit", "Peak", "Snow"]
    }
  },
  {
    id: 's2',
    title: 'Forest Speller',
    description: 'Correct the misspelled words from the woodland.',
    type: GameType.QUIZ,
    category: GameCategory.SPELLING,
    difficulty: 'Medium',
    themeColor: 'bg-lime-50',
    content: {
      questions: [
        { question: "Which is correct?", answer: "Necessary", options: ["Neccessary", "Necessary", "Neccesary"] },
        { question: "Which is correct?", answer: "Occurrence", options: ["Occurrence", "Ocurence", "Occurence"] }
      ]
    }
  },

  // SENTENCE STRUCTURE
  {
    id: 'st1',
    title: 'Path to Harmony',
    description: 'Rearrange words to create perfect sentences.',
    type: GameType.SENTENCE_SORT,
    category: GameCategory.SENTENCE,
    difficulty: 'Easy',
    themeColor: 'bg-violet-50',
    content: {
      sentences: [
        { text: "The cat sat on the mat.", words: ["The", "cat", "sat", "on", "the", "mat."] },
        { text: "Reading is a great hobby.", words: ["Reading", "is", "a", "great", "hobby."] }
      ]
    }
  }
];

// Helper to fill up to 50 games for demo purposes
const generateMoreGames = () => {
  const categories = Object.values(GameCategory);
  const types = Object.values(GameType);
  const themes = ['bg-rose-50', 'bg-sky-50', 'bg-emerald-50', 'bg-amber-50', 'bg-indigo-50', 'bg-fuchsia-50', 'bg-teal-50'];
  
  for (let i = GAMES_DATA.length + 1; i <= 50; i++) {
    const type = types[i % types.length];
    const category = categories[i % categories.length];
    
    GAMES_DATA.push({
      id: `gen-${i}`,
      title: `${category} Level ${Math.floor(i/4)}`,
      description: `Test your skills in ${category} with this level ${i} challenge.`,
      type,
      category,
      difficulty: i % 3 === 0 ? 'Hard' : (i % 2 === 0 ? 'Medium' : 'Easy'),
      themeColor: themes[i % themes.length],
      content: type === GameType.SCRAMBLE ? { words: ["Language", "Nature", "Relax", "Calm"] } : 
               type === GameType.QUIZ ? { questions: [{ question: "Is this fun?", answer: "Yes", options: ["Yes", "No"] }] } :
               { questions: [{ sentence: "The birds ___ singing.", answer: "are", options: ["is", "are", "am"] }] }
    });
  }
};

generateMoreGames();
