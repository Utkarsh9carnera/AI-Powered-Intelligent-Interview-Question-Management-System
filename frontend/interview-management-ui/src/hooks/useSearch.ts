import { useState, useCallback } from "react";

import searchService, {
  type SearchRequest,
  type SearchResult,
  type MetadataItem,
} from "../services/searchService";

const SEARCH_STORAGE_KEY = "interviewSearchHistory";

export type StoredSearch = {
  query: string;
  results: SearchResult[];
  totalRecords: number;
  availableFilters: Record<string, MetadataItem[]>;
};

function getStoredSearches(): StoredSearch[] {
  try {
    const stored = sessionStorage.getItem(
      SEARCH_STORAGE_KEY
    );

    if (!stored) return [];

    const parsed = JSON.parse(stored);

    // Make sure the stored value is actually an array
    if (Array.isArray(parsed)) {
      return parsed;
    }

    return [];
  } catch {
    return [];
  }
}

function saveSearches(searches: StoredSearch[]) {
  try {
    sessionStorage.setItem(
      SEARCH_STORAGE_KEY,
      JSON.stringify(searches)
    );
  } catch {
    // Ignore storage errors
  }
}

export function useSearch() {
  const storedSearches = getStoredSearches();

  const lastSearch =
    storedSearches.length > 0
      ? storedSearches[storedSearches.length - 1]
      : null;

  const [results, setResults] = useState<SearchResult[]>(
    lastSearch?.results ?? []
  );

  const [totalRecords, setTotalRecords] = useState(
    lastSearch?.totalRecords ?? 0
  );

  const [availableFilters, setAvailableFilters] =
    useState<Record<string, MetadataItem[]>>(
      lastSearch?.availableFilters ?? {}
    );

  const [lastQuery, setLastQuery] = useState(
    lastSearch?.query ?? ""
  );

  const [searchHistory, setSearchHistory] =
    useState<StoredSearch[]>(storedSearches);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const addSearchToHistory = useCallback(
    (search: StoredSearch) => {
      setSearchHistory((previous) => {
        const updated = [...previous, search];

        saveSearches(updated);

        return updated;
      });
    },
    []
  );

  const searchQuestions = useCallback(
    async (request: SearchRequest) => {
      try {
        setLoading(true);
        setError("");

        const response =
          await searchService.searchQuestions(request);

        const data = response.data.data;

        setResults(data.questions);
        setTotalRecords(data.totalRecords);

        setAvailableFilters(
          data.availableFilters ?? {}
        );

        setLastQuery(request.keyword);

        const newSearch: StoredSearch = {
          query: request.keyword,
          results: data.questions,
          totalRecords: data.totalRecords,
          availableFilters:
            data.availableFilters ?? {},
        };

        addSearchToHistory(newSearch);

        return newSearch;
      } catch (err: any) {
        setError(
          err.response?.data?.message ??
            "Failed to search questions."
        );

        setResults([]);
        setTotalRecords(0);
        setAvailableFilters({});

        return null;
      } finally {
        setLoading(false);
      }
    },
    [addSearchToHistory]
  );

  const aiSearch = useCallback(
    async (
      prompt: string,
      userId: string,
      metadataIds: string[]
    ) => {
      try {
        setLoading(true);
        setError("");
setResults([]);
setTotalRecords(0);
setAvailableFilters({});
        const response =
          await searchService.aiSearch({
            prompt,
            userId,
            metadataIds,
          });

        if (!response.data.success) {
          setError(response.data.message);

          return null;
        }

        const data = response.data.data;

        setResults(data.questions);
        setTotalRecords(data.totalRecords);

        setAvailableFilters(
          data.availableFilters ?? {}
        );

        setLastQuery(prompt);

        const newSearch: StoredSearch = {
          query: prompt,
          results: data.questions,
          totalRecords: data.totalRecords,
          availableFilters:
            data.availableFilters ?? {},
        };

        addSearchToHistory(newSearch);

        return newSearch;
      } catch (err: any) {
        setError(
          err.response?.data?.message ??
            "AI service is temporarily unavailable. Please try again in a moment."
        );

        setResults([]);
        setTotalRecords(0);
        setAvailableFilters({});

        return null;
      } finally {
        setLoading(false);
      }
    },
    [addSearchToHistory]
  );

  return {
    results,
    totalRecords,
    availableFilters,
    lastQuery,

    // All searches in the current conversation/session
    searchHistory,

    loading,
    error,

    searchQuestions,
    aiSearch,
  };
}