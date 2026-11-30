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

export interface MetadataItem {
  id: string;
  type: string;
  value: string;
  description: string;
}

export interface SearchResult {
  questionId: string;
  title: string;
  description: string;
  answer: string;
  codeExample?: string;
  createdBy: string;
  createdByName: string;
  createdAt: string;
  metadata: MetadataItem[];
}

export interface SearchResponse {
  totalRecords: number;
  pageNumber: number;
  pageSize: number;
  questions: SearchResult[];
  availableFilters: Record<
    string,
    MetadataItem[]
  >;
}

export interface AiSearchResponse {
  totalRecords: number;
  pageNumber: number;
  pageSize: number;
  questions: SearchResult[];
  availableFilters: Record<
    string,
    MetadataItem[]
  >;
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