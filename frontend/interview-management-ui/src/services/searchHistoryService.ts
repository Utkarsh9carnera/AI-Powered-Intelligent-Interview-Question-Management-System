import api from "./api";

import type {
  SearchHistory,
  SearchHistoryDetails,
} from "../types/searchHistory";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

const getUserSearchHistory = (userId: string) =>
  api.get<ApiResponse<SearchHistory[]>>(
    `/api/v1/search-history/${userId}`
  );

const getSearchHistoryById = (id: string) =>
  api.get<ApiResponse<SearchHistoryDetails>>(
    `/api/v1/search-history/details/${id}`
  );

const deleteSearchHistory = (id: string) =>
  api.delete<ApiResponse<void>>(
    `/api/v1/search-history/${id}`
  );

const clearSearchHistory = (userId: string) =>
  api.delete<ApiResponse<void>>(
    `/api/v1/search-history/clear/${userId}`
  );

export default {
  getUserSearchHistory,
  getSearchHistoryById,
  deleteSearchHistory,
  clearSearchHistory,
};