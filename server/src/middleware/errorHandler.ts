import type { ErrorRequestHandler, RequestHandler } from "express";

export const notFound: RequestHandler = (_req, res) => {
  res.status(404).json({ error: "The requested API route was not found." });
};

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const message = error instanceof Error ? error.message : "An unexpected server error occurred.";
  const status = message.startsWith("Please answer") ||
    message.startsWith("Each answer") ||
    message.startsWith("The submitted") ||
    message.startsWith("One or more") ? 400 : 500;

  if (status === 500) console.error(error);
  res.status(status).json({ error: message });
};