import { useEffect, useState } from "react";

import questionService from "../services/questionService";

import type { Question } from "../types/question";

export function useRelatedQuestions(
  questionId?: string
) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!questionId) return;

    const loadRelatedQuestions = async () => {
      try {
        setLoading(true);

        const response =
          await questionService.getRelatedQuestions(
            questionId
          );

        setQuestions(response.data.data);
        setError("");
      } catch (err: any) {
        setError(
          err.response?.data?.message ??
            "Failed to load related questions."
        );
      } finally {
        setLoading(false);
      }
    };

    loadRelatedQuestions();
  }, [questionId]);

  return {
    questions,
    loading,
    error,
  };
}