
export enum GameType {
  SCRAMBLE = 'scramble',
  FILL_BLANKS = 'fill_blanks',
  SENTENCE_SORT = 'sentence_sort',
  MATCHING = 'matching',
  QUIZ = 'quiz'
}

export enum GameCategory {
  GRAMMAR = 'Grammar',
  VOCABULARY = 'Vocabulary',
  SPELLING = 'Spelling',
  SENTENCE = 'Sentence Structure'
}

export interface Game {
  id: string;
  title: string;
  description: string;
  type: GameType;
  category: GameCategory;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  themeColor: string;
  content: any;
}

export interface UserProgress {
  completedGames: string[];
  totalScore: number;
  lastPlayed: string | null;
}
