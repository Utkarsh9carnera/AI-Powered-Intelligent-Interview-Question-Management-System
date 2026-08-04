import { useEffect, useState } from "react";
import questionService, {
  type QuestionStatistics,
} from "../services/questionService";

export function useQuestionStatistics() {
  const [statistics, setStatistics] =
    useState<QuestionStatistics>({
      totalQuestions: 0,
      activeQuestions: 0,
      inactiveQuestions: 0,
      organizations: 0,
      newThisMonth: 0,
    });

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const loadStatistics = async () => {
    try {
      setLoading(true);

      const response =
        await questionService.getStatistics();

      setStatistics(response.data.data);

      setError("");
    } catch (err: any) {
      setError(
        err.response?.data?.message ??
          "Failed to load statistics."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStatistics();
  }, []);

  return {
    statistics,
    loading,
    error,
    refresh: loadStatistics,
  };
}