import {
  Alert,
  Box,
  CircularProgress,
  Typography,
} from "@mui/material";

import SearchResultCard from "./SearchResultCard";
import type { SearchResult } from "../../services/searchService";

type SearchResultsProps = {
  results: SearchResult[];
  totalRecords: number;
  loading: boolean;
  error: string;
  query?: string;
};

function SearchResults({
  results,
  totalRecords,
  loading,
  error,
  query = "",
}: SearchResultsProps) {
  return (
    <Box>
      {/* Result heading */}
      {!loading && !error && results.length > 0 && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 3,
          }}
        >
          <Typography
            sx={{
              color: "#64748B",
              fontWeight: 600,
            }}
          >
            Found {totalRecords} interview questions matching your
            request.
          </Typography>
        </Box>
      )}

      {/* Loading */}
      {loading && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            mt: 4,
            mb: 4,
            px: 1,
          }}
        >
          <CircularProgress size={24} />

          <Typography
            sx={{
              color: "#64748B",
              fontSize: 16,
            }}
          >
            Searching interview questions...
          </Typography>
        </Box>
      )}

      {/* Error */}
      {!loading && error && (
        <Alert
          severity="warning"
          sx={{
            mb: 3,
            borderRadius: 2,
          }}
        >
          {error}
        </Alert>
      )}

      {/* Results */}
      {!loading &&
        !error &&
        results.length > 0 &&
        results.map((question, index) => (
          <SearchResultCard
            key={question.questionId}
            id={question.questionId}
            number={index + 1}
            title={question.title}
            description={question.description}
            answer={question.answer}
            codeExample={question.codeExample}
            topic={
              question.metadata.find(
                (m) => m.type === "Topic"
              )?.value ?? "-"
            }
            difficulty={
              (question.metadata.find(
                (m) => m.type === "Difficulty"
              )?.value as
                | "Easy"
                | "Medium"
                | "Hard") ?? "Easy"
            }
          />
        ))}

      {/* No results */}
      {!loading &&
        !error &&
        query &&
        results.length === 0 && (
          <Typography
            sx={{
              color: "#64748B",
              mt: 4,
            }}
          >
            No interview questions found for "{query}".
          </Typography>
        )}
    </Box>
  );
}

export default SearchResults;