
import { Box } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import SearchHeader from "../../components/search/SearchHeader";
import FilterSidebar from "../../components/search/FilterSidebar";
import SearchResults from "../../components/search/SearchResults";
import SearchHistory from "../../components/search/SearchHistory";

import { useSearch } from "../../hooks/useSearch";
import type { SearchResult } from "../../services/searchService";

type ChatMessage = {
  id: string;
  type: "user" | "assistant";
  query?: string;
  results?: SearchResult[];
  totalRecords?: number;
  error?: string;
};

function SearchPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("q") ?? "";

  const [
    selectedMetadataIds,
    setSelectedMetadataIds,
  ] = useState<string[]>([]);

  const {
    availableFilters,
    loading,
    aiSearch,
  } = useSearch();

  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const [lastProcessedQuery, setLastProcessedQuery] =
    useState("");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Used to ignore search responses from a chat that was already cleared.
  const chatGenerationRef = useRef(0);

  const groupedMetadata = availableFilters;

  /*
   * NEW CHAT RESET
   *
   * Triggered by the sidebar button:
   * /search?newChat=timestamp
   *
   * Clears the current frontend conversation without logging out.
   */
  useEffect(() => {
    if (!searchParams.has("newChat")) return;

    chatGenerationRef.current += 1;

    setMessages([]);
    setSelectedMetadataIds([]);
    setLastProcessedQuery("");

    // Remove the reset parameter from the URL.
    setSearchParams({}, { replace: true });
  }, [searchParams, setSearchParams]);

  /*
   * AI SEARCH
   *
   * Adds messages to the existing conversation instead of
   * replacing the previous messages.
   */
  useEffect(() => {
    if (!query) return;

    if (lastProcessedQuery === query) return;

    setLastProcessedQuery(query);

    const currentGeneration = chatGenerationRef.current;

    const user = JSON.parse(
      localStorage.getItem("user") ?? "{}"
    );

    const userId = user.userId;

    if (!userId) {
      return;
    }

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      type: "user",
      query,
    };

    setMessages((previous) => [...previous, userMessage]);

    const performSearch = async () => {
      try {
        const searchResult = await aiSearch(
          query,
          userId,
          selectedMetadataIds
        );

        // Ignore results from a previous chat after New Chat was clicked.
        if (currentGeneration !== chatGenerationRef.current) {
          return;
        }

        if (!searchResult) {
          setMessages((previous) => [
            ...previous,
            {
              id: `assistant-${Date.now()}`,
              type: "assistant",
              query,
              results: [],
              totalRecords: 0,
              error: "Unable to find questions for this request.",
            },
          ]);

          return;
        }

        const assistantMessage: ChatMessage = {
          id: `assistant-${Date.now()}`,
          type: "assistant",
          query,
          results: searchResult.results,
          totalRecords: searchResult.totalRecords,
        };

        setMessages((previous) => [...previous, assistantMessage]);
      } catch {
        if (currentGeneration !== chatGenerationRef.current) {
          return;
        }

        setMessages((previous) => [
          ...previous,
          {
            id: `assistant-${Date.now()}`,
            type: "assistant",
            query,
            results: [],
            totalRecords: 0,
            error: "Something went wrong while searching. Please try again.",
          },
        ]);
      }
    };

    performSearch();
  }, [
    query,
    selectedMetadataIds,
    aiSearch,
    lastProcessedQuery,
  ]);

  /*
   * SCROLL TO LATEST MESSAGE
   */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [messages, loading]);

  /*
   * HANDLE SEARCH FROM HEADER
   */
  const handleSearch = (text: string) => {
    const trimmedText = text.trim();

    if (!trimmedText) return;

    navigate(`/search?q=${encodeURIComponent(trimmedText)}`);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F8FAFC",
      }}
    >
      <SearchHeader onSearch={handleSearch} />

      <Box
        sx={{
          display: "flex",
          gap: 3,
          px: 3,
          py: 3,
          alignItems: "flex-start",
        }}
      >
        {/* LEFT - FILTERS */}
        <Box
          sx={{
            width: 290,
            flexShrink: 0,
          }}
        >
          <FilterSidebar
            groupedMetadata={groupedMetadata}
            selectedMetadataIds={selectedMetadataIds}
            onSelectionChange={setSelectedMetadataIds}
          />
        </Box>

        {/* CENTER - CHAT */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
          }}
        >
          {/* CHAT MESSAGES */}
          {messages.map((message) => {
            // USER MESSAGE
            if (message.type === "user") {
              return (
                <Box
                  key={message.id}
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    mb: 3,
                  }}
                >
                  <Box
                    sx={{
                      bgcolor: "#2563EB",
                      color: "#FFFFFF",
                      px: 2.5,
                      py: 1.5,
                      borderRadius: "18px 18px 4px 18px",
                      maxWidth: "75%",
                      fontSize: 15,
                      fontWeight: 500,
                    }}
                  >
                    {message.query}
                  </Box>
                </Box>
              );
            }

            // ASSISTANT MESSAGE
            return (
              <Box
                key={message.id}
                ref={
                  message.id === messages[messages.length - 1]?.id
                    ? messagesEndRef
                    : undefined
                }
                sx={{
                  mb: 5,
                }}
              >
                {/* Assistant heading */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mb: 2,
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      fontSize: 22,
                    }}
                  >
                    📖
                  </Box>

                  <Box
                    sx={{
                      fontSize: 16,
                      fontWeight: 600,
                      color: "#0F172A",
                    }}
                  >
                    I found {message.totalRecords ?? 0} interview questions
                    matching your request.
                  </Box>
                </Box>

                {/* Error or results */}
                {message.error ? (
                  <Box
                    sx={{
                      color: "#DC2626",
                      bgcolor: "#FEF2F2",
                      borderRadius: 2,
                      p: 2,
                    }}
                  >
                    {message.error}
                  </Box>
                ) : (
                  <SearchResults
                    results={message.results ?? []}
                    totalRecords={message.totalRecords ?? 0}
                    loading={false}
                    error=""
                    query={message.query ?? ""}
                  />
                )}
              </Box>
            );
          })}

          {/* CURRENT SEARCH LOADING */}
          {loading && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                mb: 5,
                color: "#64748B",
              }}
            >
              <Box
                component="span"
                sx={{
                  fontSize: 22,
                }}
              >
                📖
              </Box>

              <Box>Searching interview questions...</Box>
            </Box>
          )}

          {/* EMPTY CHAT */}
          {messages.length === 0 && !loading && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: 300,
                color: "#94A3B8",
                textAlign: "center",
                fontSize: 16,
              }}
            >
              Start a new conversation. Ask anything about interview questions.
            </Box>
          )}

          <div ref={messagesEndRef} />
        </Box>

        {/* RIGHT - SEARCH HISTORY */}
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