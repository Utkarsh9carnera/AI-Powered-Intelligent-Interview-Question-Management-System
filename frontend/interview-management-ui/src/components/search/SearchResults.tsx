import {
  Box,
  CircularProgress,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";

import SearchResultCard from "./SearchResultCard";
import type { SearchResult } from "../../services/searchService";
type SearchResultsProps = {
  results: SearchResult[];
  totalRecords: number;
  loading: boolean;
  error: string;

  sortBy: string;
  onSortChange: (value: string) => void;
};

function SearchResults({
  results,
  totalRecords,
  loading,
  error,
  sortBy,
  onSortChange,
}: SearchResultsProps) {
  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography
          sx={{
            color: "#64748B",
            fontWeight: 600,
          }}
        >
          Found {totalRecords} results for{" "}
          <Box
            component="span"
            sx={{
              color: "#2563EB",
              fontWeight: 700,
            }}
          >
            All Questions
          </Box>
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Typography
            sx={{
              fontSize: 14,
            }}
          >
            Sort by:
          </Typography>

          <Select
  value={sortBy}
  onChange={(e) =>
    onSortChange(e.target.value)
  }
  size="small"
  sx={{ minWidth: 140 }}
>
  <MenuItem value="Relevance">
    Relevance
  </MenuItem>

  <MenuItem value="Newest">
    Newest
  </MenuItem>

  <MenuItem value="Oldest">
    Oldest
  </MenuItem>
</Select>
        </Box>
      </Box>

      {loading && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 6,
          }}
        >
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Typography color="error">
          {error}
        </Typography>
      )}

      {!loading &&
        !error &&
        results.map(
          (question: any, index: number) => (
            <SearchResultCard
              key={question.questionId}
              id={question.questionId}
              number={index + 1}
              title={question.title}
              topic={
                question.metadata.find(
                  (m: any) =>
                    m.type === "Topic"
                )?.value ?? "-"
              }
              difficulty={
                (question.metadata.find(
                  (m: any) =>
                    m.type ===
                    "Difficulty"
                )?.value as
                  | "Easy"
                  | "Medium"
                  | "Hard") ?? "Easy"
              }
            />
          )
        )}
    </Box>
  );
}

export default SearchResults;