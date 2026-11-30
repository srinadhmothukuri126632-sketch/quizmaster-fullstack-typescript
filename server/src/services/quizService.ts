import { questions } from "../data/questions.js";
import type { PublicQuestion, QuizResult, SubmitAnswer } from "../types.js";

export function getPublicQuestions(): PublicQuestion[] {
  return questions.map(({ id, prompt, options }) => ({ id, prompt, options }));
}

export function gradeQuiz(submissions: SubmitAnswer[]): QuizResult {
  const questionIds = new Set(questions.map(question => question.id));

  if (!Array.isArray(submissions) || submissions.length !== questions.length) {
    throw new Error("Please answer every question before submitting.");
  }

  const submittedIds = new Set<number>();
  for (const answer of submissions) {
    if (!answer || !Number.isInteger(answer.questionId) || !Number.isInteger(answer.selectedOption)) {
      throw new Error("Each answer must contain a valid question ID and option number.");
    }
    if (!questionIds.has(answer.questionId) || submittedIds.has(answer.questionId)) {
      throw new Error("The submitted answers contain an unknown or repeated question.");
    }
    const question = questions.find(item => item.id === answer.questionId)!;
    if (answer.selectedOption < 0 || answer.selectedOption >= question.options.length) {
      throw new Error("One or more selected options are invalid.");
    }
    submittedIds.add(answer.questionId);
  }

  const answers = submissions.map(submission => {
    const question = questions.find(item => item.id === submission.questionId)!;
    return {
      questionId: question.id,
      selectedOption: submission.selectedOption,
      correctOption: question.correctAnswer,
      isCorrect: submission.selectedOption === question.correctAnswer,
      explanation: question.explanation
    };
  });

  const score = answers.filter(answer => answer.isCorrect).length;
  return {
    score,
    total: questions.length,
    percentage: Math.round((score / questions.length) * 100),
    answers
  };
}