import api from "./api";

export interface SearchRequest {
  userId: string;
  keyword: string;
  metadataIds: string[];
  pageNumber: number;
  pageSize: number;
  sortBy: string;
}

export interface AiSearchRequest {
  prompt: string;
  userId: string;
  metadataIds: string[];
}

export interface SearchResult {
  questionId: string;
  title: string;
  description: string;
  answer: string;
  createdBy: string;
  createdByName: string;
  createdAt: string;
  metadata: {
    id: string;
    type: string;
    value: string;
  }[];
}

export interface SearchResponse {
  totalRecords: number;
  pageNumber: number;
  pageSize: number;
  questions: SearchResult[];
}

export interface AiSearchResponse {
  totalRecords: number;
  pageNumber: number;
  pageSize: number;
  questions: SearchResult[];
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

const searchQuestions = (
  data: SearchRequest
) =>
  api.post<ApiResponse<SearchResponse>>(
    "/search/questions",
    data
  );

const aiSearch = (
  data: AiSearchRequest
) =>
  api.post<ApiResponse<AiSearchResponse>>(
    "/search/ai",
    data
  );

export default {
  searchQuestions,
  aiSearch,
};