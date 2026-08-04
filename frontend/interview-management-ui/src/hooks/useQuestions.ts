import { useEffect, useState } from "react";

import questionService, {
  type CreateQuestionRequest,
  type UpdateQuestionRequest,
} from "../services/questionService";

import type { Question } from "../types/question";

export function useQuestions() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [totalRecords, setTotalRecords] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  const loadQuestions = async (
    page: number = pageNumber,
    size: number = pageSize
  ) => {
    try {
      setLoading(true);

      const response =
        await questionService.getQuestions(
          page,
          size
        );

      const result = response.data.data;

      setQuestions(result.items);
      setTotalRecords(result.totalRecords);
      setPageNumber(result.pageNumber);
      setPageSize(result.pageSize);
      setTotalPages(result.totalPages);

      setError("");
    } catch (err: any) {
      setError(
        err.response?.data?.message ??
          "Failed to load questions."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions(pageNumber, pageSize);
  }, [pageNumber, pageSize]);

  const createQuestion = async (
    data: CreateQuestionRequest
  ) => {
    await questionService.createQuestion(data);
    await loadQuestions(pageNumber, pageSize);
  };

  const updateQuestion = async (
    id: string,
    data: UpdateQuestionRequest
  ) => {
    await questionService.updateQuestion(
      id,
      data
    );

    await loadQuestions(pageNumber, pageSize);
  };

  const deleteQuestion = async (
    id: string
  ) => {
    await questionService.deleteQuestion(id);
    await loadQuestions(pageNumber, pageSize);
  };

  return {
    questions,
    totalRecords,
    pageNumber,
    pageSize,
    totalPages,
    setPageNumber,
    loading,
    error,
    refresh: loadQuestions,
    createQuestion,
    updateQuestion,
    deleteQuestion,
  };
}