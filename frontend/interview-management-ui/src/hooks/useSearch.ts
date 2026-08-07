import { useState, useCallback } from "react";

import searchService, {
  type SearchRequest,
  type SearchResult,
  type MetadataItem,
} from "../services/searchService";

export function useSearch() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);

  const [availableFilters, setAvailableFilters] =
    useState<Record<string, MetadataItem[]>>({});

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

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

        setAvailableFilters(
          response.data.data.availableFilters ?? {}
        );

        console.log(
          "availableFilters:",
          response.data.data.availableFilters
        );

        setError("");
      } catch (err: any) {
        setError(
          err.response?.data?.message ??
            "Failed to search questions."
        );

        setResults([]);
        setTotalRecords(0);
        setAvailableFilters({});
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

        if (!response.data.success) {
          setError(response.data.message);
          setResults([]);
          setTotalRecords(0);
          setAvailableFilters({});
          return;
        }

        setResults(response.data.data.questions);

        setTotalRecords(
          response.data.data.totalRecords
        );

        setAvailableFilters(
          response.data.data.availableFilters ?? {}
        );

        console.log(
          "availableFilters:",
          response.data.data.availableFilters
        );

        setError("");
      } catch (err: any) {
        setError(
          err.response?.data?.message ??
            "AI service is temporarily unavailable. Please try again in a moment."
        );

        setResults([]);
        setTotalRecords(0);
        setAvailableFilters({});
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    results,
    totalRecords,
    availableFilters,
    loading,
    error,
    searchQuestions,
    aiSearch,
  };
}