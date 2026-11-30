import { useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";
import {
  Paper,
  InputBase,
  IconButton,
  Button,
  Divider,
  CircularProgress,
  Typography,
} from "@mui/material";

import SendRoundedIcon from "@mui/icons-material/SendRounded";
import AutoStoriesIcon from "@mui/icons-material/AutoStoriesRounded";

import { useSearch } from "../../hooks/useSearch";

function DashboardHome() {
  const conversationRef = useRef<HTMLDivElement | null>(null);

  const [message, setMessage] = useState("");

  const [expandedAnswers, setExpandedAnswers] =
    useState<Set<string>>(new Set());

  const [expandedMetadata, setExpandedMetadata] =
    useState<Set<string>>(new Set());

  const {
    loading,
    error,
    aiSearch,
    searchHistory,
  } = useSearch();

  /*
   * Scroll to the bottom when a new search starts.
   * This keeps the new question and loading indicator visible.
   */
  useEffect(() => {
    if (!loading || !conversationRef.current) return;

    requestAnimationFrame(() => {
      const container = conversationRef.current;

      if (!container) return;

      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    });
  }, [loading]);

  /*
   * Scroll to the bottom after the new search results arrive.
   */
  useEffect(() => {
    if (loading || !conversationRef.current) return;

    if (searchHistory.length === 0) return;

    requestAnimationFrame(() => {
      const container = conversationRef.current;

      if (!container) return;

      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    });
  }, [loading, searchHistory]);

  const handleSearch = async () => {
    const prompt = message.trim();

    if (!prompt || loading) return;

    const user = JSON.parse(
      localStorage.getItem("user") ?? "{}"
    );

    if (!user.userId) {
      console.error("User ID not found.");
      return;
    }

    /*
     * Clear the input immediately.
     */
    setMessage("");

    /*
     * Close any previously opened answers/metadata.
     */
    setExpandedAnswers(new Set());
    setExpandedMetadata(new Set());

    /*
     * Start the new search.
     */
    await aiSearch(
      prompt,
      user.userId,
      []
    );
  };

  const toggleAnswer = (questionId: string) => {
    setExpandedAnswers((previous) => {
      const next = new Set(previous);

      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }

      return next;
    });
  };

  const toggleMetadata = (questionId: string) => {
    setExpandedMetadata((previous) => {
      const next = new Set(previous);

      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }

      return next;
    });
  };

  const latestSearchIndex =
    searchHistory.length - 1;

  return (
    <Box
  sx={{
    height: "calc(100vh - 48px)",
    display: "flex",
    flexDirection: "column",
    maxWidth: "1000px",
    mx: "auto",
    position: "relative",
  }}
>
      {/* ============================= */}
      {/* Conversation */}
      {/* ============================= */}

      <Box
        ref={conversationRef}
        sx={{
          flex: 1,
          overflowY: "auto",
          px: { xs: 1, md: 4 },
          py: 4,
        }}
      >
        {/* ============================= */}
        {/* Welcome */}
        {/* ============================= */}

        {searchHistory.length === 0 && (
          <Box
            sx={{
              textAlign: "center",
              mt: 8,
              mb: 8,
            }}
          >
            <AutoStoriesIcon
              sx={{
                fontSize: 48,
                color: "#2563EB",
                mb: 2,
              }}
            />

            <Typography
              sx={{
                fontSize: 32,
                fontWeight: 600,
                color: "#111827",
                mb: 1,
              }}
            >
              How can I help you prepare?
            </Typography>

            <Typography
              sx={{
                fontSize: 16,
                color: "#64748B",
              }}
            >
              Ask me anything about interview questions.
            </Typography>
          </Box>
        )}

        {/* ============================= */}
        {/* Conversation History */}
        {/* ============================= */}

        {searchHistory.map((search, searchIndex) => {
          const isLatestSearch =
            searchIndex === latestSearchIndex;

          return (
            <Box
              key={`${search.query}-${searchIndex}`}
              sx={{
                mb: 5,
              }}
            >
              {/* ============================= */}
              {/* User Message */}
              {/* ============================= */}

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  mb: 3,
                }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    maxWidth: "70%",
                    px: 2.5,
                    py: 1.5,
                    bgcolor: "#2563EB",
                    color: "#FFFFFF",
                    borderRadius:
                      "18px 18px 4px 18px",
                  }}
                >
                  <Typography>
                    {search.query}
                  </Typography>
                </Paper>
              </Box>

              {/* ============================= */}
              {/* AI Response */}
              {/* ============================= */}

              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  mb: 4,
                }}
              >
                <AutoStoriesIcon
                  sx={{
                    color: "#2563EB",
                    mt: 0.5,
                  }}
                />

                <Box sx={{ flex: 1 }}>
                  {/* ============================= */}
                  {/* Loading */}
                  {/* ============================= */}

                  {loading && isLatestSearch && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      <CircularProgress
                        size={22}
                        sx={{
                          color: "#2563EB",
                        }}
                      />

                      <Typography
                        sx={{
                          color: "#64748B",
                        }}
                      >
                        Searching interview questions...
                      </Typography>
                    </Box>
                  )}

                  {/* ============================= */}
                  {/* Error */}
                  {/* ============================= */}

                  {!loading &&
                    isLatestSearch &&
                    error && (
                      <Paper
                        elevation={0}
                        sx={{
                          p: 2,
                          borderRadius: 3,
                          bgcolor: "#FEF2F2",
                          border:
                            "1px solid #FECACA",
                        }}
                      >
                        <Typography
                          sx={{
                            color: "#B91C1C",
                          }}
                        >
                          {error}
                        </Typography>
                      </Paper>
                    )}

                  {/* ============================= */}
                  {/* Results */}
                  {/* ============================= */}

                  {/*
                   * IMPORTANT:
                   *
                   * Previously this was:
                   *
                   * (!isLatestSearch || !loading)
                   *
                   * That allowed OLD results to remain visible
                   * while a new search was loading.
                   *
                   * Now results are shown ONLY when loading is false.
                   */}

                  {(!isLatestSearch || !loading) &&
  !(isLatestSearch && error) &&
  search.results.length > 0 && (
                      <>
                        <Typography
                          sx={{
                            fontSize: 17,
                            color: "#111827",
                            mb: 2,
                          }}
                        >
                          I found{" "}
                          {search.results.length}{" "}
                          interview question
                          {search.results.length !== 1
                            ? "s"
                            : ""}{" "}
                          matching your request.
                        </Typography>

                        {search.results.map(
                          (question) => (
                            <Paper
                              key={question.questionId}
                              elevation={0}
                              sx={{
                                border:
                                  "1px solid #E5E7EB",
                                borderRadius: 3,
                                p: 2.5,
                                mb: 2,
                                bgcolor: "#FFFFFF",
                              }}
                            >
                              {/* Question Title */}

                              <Typography
                                sx={{
                                  fontWeight: 600,
                                  fontSize: 16,
                                  color: "#111827",
                                  mb: 2,
                                }}
                              >
                                {question.title}
                              </Typography>

                              {/* Question Description */}

                              <Typography
                                sx={{
                                  fontSize: 14,
                                  lineHeight: 1.6,
                                  color: "#64748B",
                                  display:
                                    "-webkit-box",
                                  WebkitBoxOrient:
                                    "vertical",
                                  WebkitLineClamp: 3,
                                  overflow: "hidden",
                                  textOverflow:
                                    "ellipsis",
                                  mb: 2,
                                }}
                              >
                                {question.description ||
                                  "No description available."}
                              </Typography>

                              <Divider
                                sx={{ my: 2 }}
                              />

                              {/* ============================= */}
                              {/* GET ANSWER CONTENT */}
                              {/* ============================= */}

                              {expandedAnswers.has(
                                question.questionId
                              ) && (
                                <Box sx={{ mb: 2 }}>
                                  {/* Hide Answer */}

                                  <Button
                                    variant="text"
                                    sx={{
                                      p: 0,
                                      mb: 2,
                                      textTransform:
                                        "none",
                                      color: "#2563EB",
                                      fontWeight: 600,
                                    }}
                                    onClick={() =>
                                      toggleAnswer(
                                        question.questionId
                                      )
                                    }
                                  >
                                    Hide Answer
                                  </Button>

                                  {/* Answer */}

                                  <Box
                                    sx={{
                                      p: 2,
                                      bgcolor: "#F8FAFC",
                                      borderRadius: 2,
                                      mb: 2,
                                    }}
                                  >
                                    <Typography
                                      sx={{
                                        fontWeight: 600,
                                        fontSize: 14,
                                        mb: 1,
                                        color: "#111827",
                                      }}
                                    >
                                      Answer
                                    </Typography>

                                    <Typography
                                      sx={{
                                        fontSize: 14,
                                        lineHeight: 1.7,
                                        color: "#475569",
                                        whiteSpace:
                                          "pre-wrap",
                                      }}
                                    >
                                      {question.answer ||
                                        "No answer available."}
                                    </Typography>
                                  </Box>

                                  {/* Full Description */}

                                  <Box
                                    sx={{
                                      p: 2,
                                      bgcolor: "#F8FAFC",
                                      borderRadius: 2,
                                      mb: 2,
                                    }}
                                  >
                                    <Typography
                                      sx={{
                                        fontWeight: 600,
                                        fontSize: 14,
                                        mb: 1,
                                        color: "#111827",
                                      }}
                                    >
                                      Description
                                    </Typography>

                                    <Typography
                                      sx={{
                                        fontSize: 14,
                                        lineHeight: 1.7,
                                        color: "#475569",
                                        whiteSpace:
                                          "pre-wrap",
                                      }}
                                    >
                                      {question.description ||
                                        "No description available."}
                                    </Typography>
                                  </Box>

                                  {/* Code Example */}

                                  {question.codeExample && (
                                    <Box
                                      sx={{
                                        p: 2,
                                        bgcolor: "#0F172A",
                                        borderRadius: 2,
                                        overflowX:
                                          "auto",
                                      }}
                                    >
                                      <Typography
                                        sx={{
                                          fontWeight: 600,
                                          fontSize: 14,
                                          mb: 1,
                                          color: "#FFFFFF",
                                        }}
                                      >
                                        Code Example
                                      </Typography>

                                      <Typography
                                        component="pre"
                                        sx={{
                                          m: 0,
                                          fontSize: 13,
                                          lineHeight: 1.6,
                                          color: "#E2E8F0",
                                          whiteSpace:
                                            "pre-wrap",
                                        }}
                                      >
                                        {
                                          question.codeExample
                                        }
                                      </Typography>
                                    </Box>
                                  )}
                                </Box>
                              )}

                              {/* ============================= */}
                              {/* KNOW MORE - METADATA */}
                              {/* ============================= */}

                              {expandedMetadata.has(
                                question.questionId
                              ) && (
                                <Box
                                  sx={{
                                    mb: 2,
                                    p: 2,
                                    bgcolor: "#F8FAFC",
                                    borderRadius: 2,
                                  }}
                                >
                                  <Typography
                                    sx={{
                                      fontWeight: 600,
                                      fontSize: 14,
                                      mb: 2,
                                      color: "#111827",
                                    }}
                                  >
                                    Metadata
                                  </Typography>

                                  <Box
                                    sx={{
                                      display: "grid",
                                      gridTemplateColumns:
                                        {
                                          xs: "1fr",
                                          sm: "1fr 1fr",
                                        },
                                      gap: 1.5,
                                    }}
                                  >
                                    {question.metadata.map(
                                      (item) => (
                                        <Box
                                          key={item.id}
                                          sx={{
                                            p: 1.5,
                                            bgcolor:
                                              "#FFFFFF",
                                            border:
                                              "1px solid #E5E7EB",
                                            borderRadius: 2,
                                          }}
                                        >
                                          <Typography
                                            sx={{
                                              fontSize: 12,
                                              color:
                                                "#94A3B8",
                                              mb: 0.5,
                                            }}
                                          >
                                            {item.type}
                                          </Typography>

                                          <Typography
                                            sx={{
                                              fontSize: 14,
                                              fontWeight: 500,
                                              color:
                                                "#334155",
                                            }}
                                          >
                                            {item.value}
                                          </Typography>

                                          {item.description && (
                                            <Typography
                                              sx={{
                                                fontSize: 12,
                                                color:
                                                  "#64748B",
                                                mt: 0.5,
                                              }}
                                            >
                                              {
                                                item.description
                                              }
                                            </Typography>
                                          )}
                                        </Box>
                                      )
                                    )}
                                  </Box>
                                </Box>
                              )}

                              {/* ============================= */}
                              {/* ACTIONS */}
                              {/* ============================= */}

                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent:
                                    "space-between",
                                  alignItems:
                                    "center",
                                }}
                              >
                                {/* Get Answer */}

                                {!expandedAnswers.has(
                                  question.questionId
                                ) && (
                                  <Button
                                    variant="text"
                                    sx={{
                                      textTransform:
                                        "none",
                                      color: "#2563EB",
                                      fontWeight: 600,
                                    }}
                                    onClick={() =>
                                      toggleAnswer(
                                        question.questionId
                                      )
                                    }
                                  >
                                    Get Answer
                                  </Button>
                                )}

                                {/* Know More */}

                                <Button
                                  variant="text"
                                  sx={{
                                    textTransform:
                                      "none",
                                    color: "#64748B",
                                    fontWeight: 600,
                                    ml: "auto",
                                  }}
                                  onClick={() =>
                                    toggleMetadata(
                                      question.questionId
                                    )
                                  }
                                >
                                  {expandedMetadata.has(
                                    question.questionId
                                  )
                                    ? "Hide Metadata"
                                    : "Know More"}
                                </Button>
                              </Box>
                            </Paper>
                          )
                        )}
                      </>
                    )}

                  {/* ============================= */}
                  {/* No Results */}
                  {/* ============================= */}

                  {!loading &&
                    !error &&
                    search.results.length === 0 && (
                      <Typography
                        sx={{
                          color: "#64748B",
                        }}
                      >
                        I couldn't find any questions
                        matching your request.
                      </Typography>
                    )}
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* ============================= */}
      {/* Chat Input */}
      {/* ============================= */}

      <Box
  sx={{
    px: { xs: 1, md: 4 },
    pb: 2,

    ...(searchHistory.length === 0
      ? {
          position: "absolute",
          left: 0,
          right: 0,
          top: "45%",
          transform: "translateY(-50%)",
        }
      : {}),
  }}
>
        <Paper
          elevation={0}
          sx={{
            display: "flex",
            alignItems: "center",
            border: "1px solid #D1D5DB",
            borderRadius: 4,
            px: 2,
            py: 1,
            bgcolor: "#FFFFFF",
          }}
        >
          <InputBase
            fullWidth
            placeholder="Ask a question..."
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.shiftKey
              ) {
                e.preventDefault();
                handleSearch();
              }
            }}
            sx={{
              px: 1,
              fontSize: 16,
            }}
          />

          <IconButton
            disabled={
              !message.trim() || loading
            }
            onClick={handleSearch}
            sx={{
              bgcolor: "#2563EB",
              color: "#FFFFFF",
              width: 42,
              height: 42,
              "&:hover": {
                bgcolor: "#1D4ED8",
              },
              "&.Mui-disabled": {
                bgcolor: "#E5E7EB",
                color: "#9CA3AF",
              },
            }}
          >
            <SendRoundedIcon fontSize="small" />
          </IconButton>
        </Paper>

        <Typography
          sx={{
            textAlign: "center",
            color: "#94A3B8",
            fontSize: 12,
            mt: 1,
          }}
        >
          AI-generated answers should be verified
          before use.
        </Typography>
      </Box>
    </Box>
  );
}

export default DashboardHome;