import type { QuizQuestion, QuizResult, SubmittedAnswer } from "../types";

const API_BASE = import.meta.env.VITE_API_URL ?? "";

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}${url}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...options?.headers }
    });
  } catch {
    throw new Error("Cannot connect to the server. Check that the backend is running.");
  }

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || `Request failed (${response.status}).`);
  }
  return payload as T;
}

export async function fetchQuestions(): Promise<QuizQuestion[]> {
  const data = await request<{ questions: QuizQuestion[] }>("/api/quiz/questions");
  return data.questions;
}

export function submitQuiz(answers: SubmittedAnswer[]): Promise<QuizResult> {
  return request<QuizResult>("/api/quiz/submit", {
    method: "POST",
    body: JSON.stringify({ answers })
  });
}