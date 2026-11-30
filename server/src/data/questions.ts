import type { Question } from "../types.js";

export const questions: Question[] = [
  {
    id: 1,
    prompt: "Which language is primarily used to build the structure of a web page?",
    options: ["Python", "HTML", "SQL", "C++"],
    correctAnswer: 1,
    explanation: "HTML defines the structure and content of web pages."
  },
  {
    id: 2,
    prompt: "What does CSS help you control?",
    options: ["Page styling and layout", "Database records", "Server hardware", "Network passwords"],
    correctAnswer: 0,
    explanation: "CSS controls the visual presentation, layout, colors and spacing of a page."
  },
  {
    id: 3,
    prompt: "Which React feature is commonly used to manage component data?",
    options: ["SELECT", "useState", "CREATE TABLE", "console.log"],
    correctAnswer: 1,
    explanation: "The useState Hook adds state to a React function component."
  },
  {
    id: 4,
    prompt: "Which HTTP method is commonly used to send new data to an API?",
    options: ["GET", "DELETE", "POST", "TRACE"],
    correctAnswer: 2,
    explanation: "POST is commonly used to submit data to a server to create or process a resource."
  },
  {
    id: 5,
    prompt: "What is TypeScript?",
    options: ["A database", "A typed superset of JavaScript", "A CSS framework", "An operating system"],
    correctAnswer: 1,
    explanation: "TypeScript adds static types to JavaScript and compiles to JavaScript."
  }
];