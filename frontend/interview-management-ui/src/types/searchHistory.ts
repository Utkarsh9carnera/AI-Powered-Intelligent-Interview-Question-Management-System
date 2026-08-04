export interface SearchHistory {
  id: string;

  userId: string;

  query: string;

  appliedFilters: string;

  aiResponse: string;

  searchedAt: string;
}

export interface SearchHistoryDetails
  extends SearchHistory {}