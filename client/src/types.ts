export interface QuizQuestion {
  id: number;
  prompt: string;
  options: string[];
}

export interface SubmittedAnswer {
  questionId: number;
  selectedOption: number;
}

export interface AnswerResult {
  questionId: number;
  selectedOption: number;
  correctOption: number;
  isCorrect: boolean;
  explanation: string;
}

export interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  answers: AnswerResult[];
}