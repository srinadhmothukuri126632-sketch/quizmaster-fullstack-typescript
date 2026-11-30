import { Router } from "express";
import { getPublicQuestions, gradeQuiz } from "../services/quizService.js";
import type { SubmitAnswer } from "../types.js";

const router = Router();

router.get("/questions", (_req, res) => {
  res.json({ questions: getPublicQuestions() });
});

router.post("/submit", (req, res, next) => {
  try {
    const answers = req.body?.answers as SubmitAnswer[];
    const result = gradeQuiz(answers);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
});

export default router;