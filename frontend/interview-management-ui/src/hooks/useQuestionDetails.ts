import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Question } from "../types/question";
import questionService from "../services/questionService";

export function useQuestionDetails() {
  const { title } = useParams();

  const [question, setQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!title) return;

    const load = async () => {
      try {
        setLoading(true);

        const response =
          await questionService.getQuestionByTitle(
            decodeURIComponent(title)
          );

        setQuestion(response.data.data);
      } catch (err: any) {
        setError(
          err.response?.data?.message ??
            "Failed to load question."
        );
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [title]);

  return {
    question,
    loading,
    error,
  };
}