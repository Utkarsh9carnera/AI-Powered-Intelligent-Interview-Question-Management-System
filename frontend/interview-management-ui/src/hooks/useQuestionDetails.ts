import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import questionService from "../services/questionService";

export function useQuestionDetails() {
  const { id } = useParams();

  const [question, setQuestion] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const load = async () => {
      try {
        setLoading(true);

        const response =
          await questionService.getQuestionById(id);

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
  }, [id]);

  return {
    question,
    loading,
    error,
  };
}