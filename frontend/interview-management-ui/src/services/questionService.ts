import api from "./api";
import type { Question } from "../types/question";

export interface CreateQuestionRequest {
  title: string;
  description: string;
  answer: string;
  codeExample?: string;
  createdBy: string;
  metadataIds: string[];
}

export interface UpdateQuestionRequest {
  title: string;
  description: string;
  answer: string;
  codeExample?: string;
  metadataIds: string[];
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PagedResponse<T> {
  items: T[];
  totalRecords: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

const getQuestions = (
  pageNumber = 1,
  pageSize = 10
) =>
  api.get<ApiResponse<PagedResponse<Question>>>(
    `/questions?pageNumber=${pageNumber}&pageSize=${pageSize}`
  );

const getStatistics = () =>
  api.get<ApiResponse<QuestionStatistics>>(
    "/questions/statistics"
  );

const getQuestionById = (id: string) =>
  api.get<ApiResponse<Question>>(
    `/questions/${id}`
  );

const getQuestionByTitle = (
  title: string
) =>
  api.get<ApiResponse<Question>>(
    `/questions/by-title/${encodeURIComponent(
      title
    )}`
  );

const getRelatedQuestions = (
  id: string
) =>
  api.get<ApiResponse<Question[]>>(
    `/questions/related/${id}`
  );

const createQuestion = (
  data: CreateQuestionRequest
) =>
  api.post<ApiResponse<Question>>(
    "/questions",
    data
  );

const updateQuestion = (
  id: string,
  data: UpdateQuestionRequest
) =>
  api.put<ApiResponse<Question>>(
    `/questions/${id}`,
    data
  );

const deleteQuestion = (
  id: string
) =>
  api.delete<ApiResponse<void>>(
    `/questions/${id}`
  );

export interface QuestionStatistics {
  totalQuestions: number;
  activeQuestions: number;
  inactiveQuestions: number;
  organizations: number;
  newThisMonth: number;
}

export default {
  getQuestions,
  getStatistics,
  getQuestionById,
  getQuestionByTitle,
  getRelatedQuestions,
  createQuestion,
  updateQuestion,
  deleteQuestion,
};