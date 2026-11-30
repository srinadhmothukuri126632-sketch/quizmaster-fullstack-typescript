export interface Question {
  id: number;
  prompt: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface PublicQuestion {
  id: number;
  prompt: string;
  options: string[];
}

export interface SubmitAnswer {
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