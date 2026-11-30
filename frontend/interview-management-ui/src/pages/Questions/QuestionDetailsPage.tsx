import {
  Box,
  Chip,
  CircularProgress,
  Divider,
  Paper,
  Typography,
} from "@mui/material";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useSearchHistory } from "../../hooks/useSearchHistory";
import { useQuestionDetails } from "../../hooks/useQuestionDetails";
import { useRelatedQuestions } from "../../hooks/useRelatedQuestions";

function QuestionDetailsPage() {
  const {
    question,
    loading,
    error,
  } = useQuestionDetails();

  const {
    questions: relatedQuestions,
    loading: relatedLoading,
  } = useRelatedQuestions(question?.id);

  const {
    history,
    loading: historyLoading,
  } = useSearchHistory();

  const navigate = useNavigate();

  const uniqueHistory = history.filter(
    (item, index, self) =>
      index ===
      self.findIndex(
        (h) =>
          h.query.trim().toLowerCase() ===
          item.query.trim().toLowerCase()
      )
  );

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 10,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography
        color="error"
        sx={{ p: 4 }}
      >
        {error}
      </Typography>
    );
  }

  if (!question) {
    return (
      <Typography sx={{ p: 4 }}>
        Question not found.
      </Typography>
    );
  }

  // Get topic from question metadata
  const topic =
    question.metadata?.find(
      (item) => item.type === "Topic"
    )?.value ?? "-";

  const difficulty =
    question.difficulty ?? "-";

  const organization =
    question.organization ?? "-";

  const manager =
    question.manager ?? "-";

  return (
    <Box
      sx={{
        bgcolor: "#F8FAFC",
        minHeight: "100vh",
        p: 3,
      }}
    >
      <Box
        sx={{
          display: "flex",
          gap: 3,
          alignItems: "flex-start",
        }}
      >
        {/* Left */}
        <Box sx={{ flex: 1 }}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 3,
              border: "1px solid #E5E7EB",
            }}
          >
            <Typography
              onClick={() => navigate(-1)}
              sx={{
                textDecoration: "none",
                color: "#64748B",
                fontSize: 14,
                cursor: "pointer",
              }}
            >
              ← Back to results
            </Typography>

            <Typography
              sx={{
                mt: 3,
                fontSize: 30,
                fontWeight: 700,
              }}
            >
              {question.title}
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 1,
                mt: 2,
                mb: 4,
                flexWrap: "wrap",
              }}
            >
              <Chip
                label={topic}
                sx={{
                  bgcolor: "#EEF2FF",
                  color: "#2563EB",
                }}
              />

              <Chip
                label={difficulty}
                sx={{
                  bgcolor: "#DCFCE7",
                  color: "#16A34A",
                }}
              />
            </Box>

            <Typography
              sx={{
                fontWeight: 700,
                mb: 1,
              }}
            >
              Answer
            </Typography>

            <Typography
              sx={{
                mb: 4,
                whiteSpace: "pre-wrap",
              }}
            >
              {question.answer}
            </Typography>

            <Divider sx={{ mb: 3 }} />

            <Typography
              sx={{
                fontWeight: 700,
                mb: 2,
              }}
            >
              Description
            </Typography>

            <Typography
              sx={{
                whiteSpace: "pre-wrap",
              }}
            >
              {question.description}
            </Typography>

            <Divider sx={{ my: 4 }} />

            <Typography
              sx={{
                fontWeight: 700,
                mb: 2,
              }}
            >
              Code Example
            </Typography>

            <Paper
              variant="outlined"
              sx={{
                p: 2,
                bgcolor: "#F8FAFC",
              }}
            >
              <pre
                style={{
                  margin: 0,
                  whiteSpace: "pre-wrap",
                  overflowX: "auto",
                  fontFamily:
                    "Consolas, Monaco, monospace",
                  fontSize: "14px",
                  lineHeight: 1.5,
                }}
              >
                {question.codeExample?.trim()
                  ? question.codeExample
                  : "// No code example available."}
              </pre>
            </Paper>
          </Paper>
        </Box>

        {/* Right */}
        <Box
          sx={{
            width: 320,
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          {/* Question Info */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: "1px solid #E5E7EB",
            }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                mb: 2,
              }}
            >
              Question Info
            </Typography>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Typography color="text.secondary">
                Difficulty
              </Typography>

              <Chip
                label={difficulty}
                size="small"
                color="success"
              />
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Typography color="text.secondary">
                Organization
              </Typography>

              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                {organization}
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Typography color="text.secondary">
                Manager
              </Typography>

              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                {manager}
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Typography color="text.secondary">
                Topic
              </Typography>

              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                {topic}
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Typography color="text.secondary">
                Created At
              </Typography>

              <Typography
                sx={{
                  fontSize: 14,
                }}
              >
                {new Date(
                  question.createdAt
                ).toLocaleDateString()}
              </Typography>
            </Box>
          </Paper>

          {/* Related Questions */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: "1px solid #E5E7EB",
            }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                mb: 2,
              }}
            >
              Related Questions
            </Typography>

            {relatedLoading ? (
              <CircularProgress size={22} />
            ) : relatedQuestions.length === 0 ? (
              <Typography
                color="text.secondary"
                sx={{
                  fontSize: 14,
                }}
              >
                No related questions found.
              </Typography>
            ) : (
              relatedQuestions.map((item) => (
                <Box
                  key={item.id}
                  sx={{
                    pb: 2,
                    mb: 2,
                    borderBottom:
                      "1px solid #E5E7EB",
                    "&:last-child": {
                      borderBottom: "none",
                      pb: 0,
                      mb: 0,
                    },
                  }}
                >
                  <Typography
                    component={Link}
                    to={`/questions/${item.id}`}
                    sx={{
                      textDecoration: "none",
                      color: "#111827",
                      fontWeight: 600,
                      "&:hover": {
                        color: "#2563EB",
                      },
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.5,
                      color: "#64748B",
                      fontSize: 13,
                    }}
                  >
                    {item.framework ?? "-"} •{" "}
                    {item.difficulty ?? "-"}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#94A3B8",
                      fontSize: 12,
                    }}
                  >
                    {item.organization ?? "-"} •{" "}
                    {item.manager ?? "-"}
                  </Typography>
                </Box>
              ))
            )}
          </Paper>

          {/* Search History */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: "1px solid #E5E7EB",
            }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                mb: 2,
              }}
            >
              Search History
            </Typography>

            {historyLoading ? (
              <CircularProgress size={22} />
            ) : history.length === 0 ? (
              <Typography
                color="text.secondary"
                sx={{ fontSize: 14 }}
              >
                No search history found.
              </Typography>
            ) : (
              uniqueHistory
                .slice(0, 5)
                .map((item) => (
                  <Box
                    key={item.id}
                    onClick={() =>
                      navigate(
                        `/search?q=${encodeURIComponent(
                          item.query
                        )}`
                      )
                    }
                    sx={{
                      pb: 2,
                      mb: 2,
                      borderBottom:
                        "1px solid #E5E7EB",
                      cursor: "pointer",
                      "&:hover": {
                        bgcolor: "#F8FAFC",
                      },
                      "&:last-child": {
                        borderBottom: "none",
                        pb: 0,
                        mb: 0,
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: 14,
                      }}
                    >
                      {item.query}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#64748B",
                        fontSize: 12,
                      }}
                    >
                      {new Date(
                        item.searchedAt
                      ).toLocaleDateString()}
                    </Typography>
                  </Box>
                ))
            )}
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}

export default QuestionDetailsPage;