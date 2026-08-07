import { useMemo, useState } from "react";

import {
  Box,
  CircularProgress,
  Typography,
} from "@mui/material";

import SearchHistoryHeader from "../../components/searchHistory/SearchHistoryHeader";
import SearchHistoryStatistics from "../../components/searchHistory/SearchHistoryStatistics";
import SearchHistoryFilters from "../../components/searchHistory/SearchHistoryFilters";
import SearchHistoryTable from "../../components/searchHistory/SearchHistoryTable";
import ViewSearchHistoryDialog from "../../components/searchHistory/ViewSearchHistoryDialog";

import searchHistoryService from "../../services/searchHistoryService";

import { useSearchHistory } from "../../hooks/useSearchHistory";

import type {
  SearchHistory,
  SearchHistoryDetails,
} from "../../types/searchHistory";

function SearchHistoryPage() {
  const [globalSearch, setGlobalSearch] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [user] =
    useState("");

  const [viewOpen, setViewOpen] =
    useState(false);

  const [
    selectedHistory,
    setSelectedHistory,
  ] =
    useState<SearchHistoryDetails>();

  const {
  history,
  loading,
  error,
  deleteHistory,
  clearHistory,
} = useSearchHistory();

  // Remove blank searches
  // Remove blank searches
console.log("History:", history);
console.log("History Count:", history.length);
  const validHistory = useMemo(() => {
    return history.filter(
      (item) => item.query.trim() !== ""
    );
  }, [history]);

  // Search filter
  const filteredHistory = useMemo(() => {
  return validHistory
    .filter(
      (item) =>
        search === "" ||
        item.query
          .toLowerCase()
          .includes(search.toLowerCase())
    )
    .filter(
      (item, index, self) =>
        index ===
        self.findIndex(
          (h) =>
            h.query.trim().toLowerCase() ===
            item.query.trim().toLowerCase()
        )
    );
}, [validHistory, search]);

  const today = new Date();

  const totalSearches =
    filteredHistory.length;

  const todaySearches =
    filteredHistory.filter((h) => {
      const diff =
        (today.getTime() -
          new Date(
            h.searchedAt
          ).getTime()) /
        (1000 * 60 * 60 * 24);

      return diff <= 7;
    }).length;

  const thisMonth =
    filteredHistory.filter((h) => {
      const d = new Date(
        h.searchedAt
      );

      return (
        d.getMonth() ===
          today.getMonth() &&
        d.getFullYear() ===
          today.getFullYear()
      );
    }).length;

  const popularSearches =
    useMemo(() => {
      const counts =
        new Map<
          string,
          number
        >();

      validHistory.forEach(
        (item) => {
          const query =
            item.query.trim();

          counts.set(
            query,
            (counts.get(query) ??
              0) + 1
          );
        }
      );

      return Array.from(
        counts.entries()
      )
        .sort(
          (a, b) =>
            b[1] - a[1]
        )
        .slice(0, 5);
    }, [validHistory]);

  const handleView =
    async (
      item: SearchHistory
    ) => {
      const response =
        await searchHistoryService.getSearchHistoryById(
          item.id
        );

      setSelectedHistory(
        response.data.data
      );

      setViewOpen(true);
    };

  return (
    <Box sx={{ p: 4 }}>
      <SearchHistoryHeader
        search={globalSearch}
        onSearchChange={
          setGlobalSearch
        }
      />

      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          mb: 1,
        }}
      >
        Search History
      </Typography>

      <Typography
        sx={{
          color:
            "text.secondary",
          mb: 4,
        }}
      >
        View your previous AI
        searches.
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: 3,
          alignItems:
            "flex-start",
        }}
      >
        <Box
          sx={{
            flex: 1,
          }}
        >
          <SearchHistoryFilters
  search={search}
  onSearchChange={setSearch}
  onClearHistory={clearHistory}
/>

          {loading && (
            <Box
              sx={{
                display: "flex",
                justifyContent:
                  "center",
                mt: 5,
              }}
            >
              <CircularProgress />
            </Box>
          )}

          {!loading &&
            error && (
              <Typography color="error">
                {error}
              </Typography>
            )}

          {!loading &&
            !error && (
              <SearchHistoryTable
                history={
                  filteredHistory
                }
                onView={
                  handleView
                }
                onDelete={async (
                  item
                ) => {
                  await deleteHistory(
                    item.id
                  );
                }}
              />
            )}
        </Box>

        <Box
          sx={{
            width: 300,
            display: "flex",
            flexDirection:
              "column",
            gap: 3,
          }}
        >
          <SearchHistoryStatistics
            totalSearches={
              totalSearches
            }
            todaySearches={
              todaySearches
            }
            uniqueUsers={1}
            thisMonth={
              thisMonth
            }
          />

          <Box
            sx={{
              p: 3,
              borderRadius: 3,
              border:
                "1px solid #E5E7EB",
              bgcolor:
                "#FFFFFF",
            }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                mb: 2,
              }}
            >
              Most Searched
            </Typography>

            {popularSearches.length ===
            0 ? (
              <Typography
                color="text.secondary"
              >
                No searches yet.
              </Typography>
            ) : (
              popularSearches.map(
                (
                  [query, count],
                  index
                ) => (
                  <Typography
                    key={query}
                    sx={{
                      py: 1,
                      fontSize: 14,
                      borderBottom:
                        index !==
                        popularSearches.length -
                          1
                          ? "1px solid #F1F5F9"
                          : "none",
                    }}
                  >
                    {index + 1}.{" "}
                    {query} ({count})
                  </Typography>
                )
              )
            )}
          </Box>
        </Box>
      </Box>

      <ViewSearchHistoryDialog
        open={viewOpen}
        history={
          selectedHistory
        }
        onClose={() =>
          setViewOpen(false)
        }
      />
    </Box>
  );
}

export default SearchHistoryPage;