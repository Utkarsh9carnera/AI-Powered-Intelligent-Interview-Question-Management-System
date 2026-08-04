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

const getUserSearchHistory = (
  userId: string
) =>
  api.get<ApiResponse<SearchHistory[]>>(
    `/search-history/${userId}`
  );

const getSearchHistoryById = (
  id: string
) =>
  api.get<ApiResponse<SearchHistoryDetails>>(
    `/search-history/details/${id}`
  );

const deleteSearchHistory = (
  id: string
) =>
  api.delete<ApiResponse<void>>(
    `/search-history/${id}`
  );

const clearSearchHistory = (
  userId: string
) =>
  api.delete<ApiResponse<void>>(
    `/search-history/clear/${userId}`
  );

export default {
  getUserSearchHistory,
  getSearchHistoryById,
  deleteSearchHistory,
  clearSearchHistory,
};