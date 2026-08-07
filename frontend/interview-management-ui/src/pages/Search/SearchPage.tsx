import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import SearchHeader from "../../components/search/SearchHeader";
import FilterSidebar from "../../components/search/FilterSidebar";
import SearchResults from "../../components/search/SearchResults";
import SearchHistory from "../../components/search/SearchHistory";

import { useSearch } from "../../hooks/useSearch";

function SearchPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const query = searchParams.get("q") ?? "";

  const [
    selectedMetadataIds,
    setSelectedMetadataIds,
  ] = useState<string[]>([]);

  const {
  results,
  totalRecords,
  availableFilters,
  loading,
  error,
  aiSearch,
} = useSearch();
  const groupedMetadata = availableFilters;
"Available Filters:", availableFilters);
  useEffect(() => {
    if (!query) return;

    const user = JSON.parse(
      localStorage.getItem("user") ?? "{}"
    );

    aiSearch(
      query,
      user.userId,
      selectedMetadataIds
    );
  }, [
    query,
    selectedMetadataIds,
    aiSearch,
  ]);
availableFilters);
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F8FAFC",
      }}
    >
      <SearchHeader
        onSearch={(text) => {
          navigate(
            `/search?q=${encodeURIComponent(
              text
            )}`
          );
        }}
      />

      <Box
        sx={{
          display: "flex",
          gap: 3,
          px: 3,
          py: 3,
          alignItems: "flex-start",
        }}
      >
        {/* Left */}
        <Box
          sx={{
            width: 290,
            flexShrink: 0,
          }}
        >
          <FilterSidebar
            groupedMetadata={groupedMetadata}
            selectedMetadataIds={
              selectedMetadataIds
            }
            onSelectionChange={
              setSelectedMetadataIds
            }
          />
        </Box>

        {/* Center */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
          }}
        >
          <SearchResults
            results={results}
            totalRecords={totalRecords}
            loading={loading}
            error={error}
          />
        </Box>

        {/* Right */}
        <Box
          sx={{
            width: 300,
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <SearchHistory />
        </Box>
      </Box>
    </Box>
  );
}

export default SearchPage;