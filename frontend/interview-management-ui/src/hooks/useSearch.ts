import { useState, useCallback } from "react";

import searchService, {
  type SearchRequest,
  type SearchResult,
} from "../services/searchService";

export function useSearch() {
  const [results, setResults] =
    useState<SearchResult[]>([]);

  const [totalRecords, setTotalRecords] =
    useState(0);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const searchQuestions = useCallback(
    async (request: SearchRequest) => {
      try {
        setLoading(true);

        const response =
          await searchService.searchQuestions(request);

        setResults(response.data.data.questions);
        setTotalRecords(
          response.data.data.totalRecords
        );
        setError("");
      } catch (err: any) {
        setError(
          err.response?.data?.message ??
            "Failed to search questions."
        );

        setResults([]);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const aiSearch = useCallback(
    async (
      prompt: string,
      userId: string,
      metadataIds: string[]
    ) => {
      try {
        setLoading(true);

        const response =
          await searchService.aiSearch({
            prompt,
            userId,
            metadataIds,
          });

        setResults(
          response.data.data.questions
        );

        setTotalRecords(
          response.data.data.totalRecords
        );

        setError("");
      } catch (err: any) {
        setError(
          err.response?.data?.message ??
            "AI search failed."
        );

        setResults([]);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    results,
    totalRecords,
    loading,
    error,
    searchQuestions,
    aiSearch,
  };
}