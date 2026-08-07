import {
  Alert,
  Box,
  CircularProgress,
  Typography,
} from "@mui/material";

import { useSearchParams } from "react-router-dom";

import SearchResultCard from "./SearchResultCard";
import type { SearchResult } from "../../services/searchService";

type SearchResultsProps = {
  results: SearchResult[];
  totalRecords: number;
  loading: boolean;
  error: string;
};

function SearchResults({
  results,
  totalRecords,
  loading,
  error,
}: SearchResultsProps) {
  const [searchParams] = useSearchParams();

  const query = searchParams.get("q") ?? "";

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
            "{query}"
          </Box>
        </Typography>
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

      {!loading &&
        !error &&
        results.map(
          (question: any, index: number) => (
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
      (m: any) => m.type === "Topic"
    )?.value ?? "-"
  }
  difficulty={
    (question.metadata.find(
      (m: any) =>
        m.type === "Difficulty"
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