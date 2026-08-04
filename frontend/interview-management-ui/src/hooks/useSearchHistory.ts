import { useEffect, useState } from "react";

import searchHistoryService from "../services/searchHistoryService";

import type {
  SearchHistory,
} from "../types/searchHistory";

export function useSearchHistory() {
  const [history, setHistory] =
    useState<SearchHistory[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  const loadHistory =
    async () => {
      try {
        setLoading(true);

        if (!user?.userId) {
          setHistory([]);
          return;
        }

        const response =
          await searchHistoryService.getUserSearchHistory(
            user.userId
          );

        const cleanedHistory =
  response.data.data
    .filter(
      (item: SearchHistory) =>
        item.query.trim() !== ""
    )
    .sort(
      (
        a: SearchHistory,
        b: SearchHistory
      ) =>
        new Date(
          b.searchedAt
        ).getTime() -
        new Date(
          a.searchedAt
        ).getTime()
    );

setHistory(cleanedHistory);

        setError("");
      } catch (err: any) {
        setError(
          err.response?.data?.message ??
            "Failed to load search history."
        );
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    loadHistory();
  }, []);

  const deleteHistory =
    async (id: string) => {
      await searchHistoryService.deleteSearchHistory(
        id
      );

      await loadHistory();
    };

  const clearHistory =
    async () => {
      if (!user?.userId) return;

      await searchHistoryService.clearSearchHistory(
        user.userId
      );

      await loadHistory();
    };

  return {
  history,
  loading,
  error,
  refresh: loadHistory,
  deleteHistory,
  clearHistory,
};
}