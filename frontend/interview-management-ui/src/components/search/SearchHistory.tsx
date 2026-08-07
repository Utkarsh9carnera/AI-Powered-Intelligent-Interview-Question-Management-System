import {
  Box,
  CircularProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";

import { Link } from "react-router-dom";

import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";

import { useSearchHistory } from "../../hooks/useSearchHistory";

function SearchHistory() {
  const {
    history,
    loading,
    error,
  } = useSearchHistory();

  // Remove duplicate search queries (case-insensitive)
  const uniqueHistory = history.filter(
    (item, index, self) =>
      index ===
      self.findIndex(
        (h) =>
          h.query.trim().toLowerCase() ===
          item.query.trim().toLowerCase()
      )
  );

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: "1px solid #E5E7EB",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography
          sx={{
            fontSize: 18,
            fontWeight: 700,
          }}
        >
          Search History
        </Typography>

        <Typography
          component={Link}
          to="/search-history"
          sx={{
            color: "#2563EB",
            fontSize: 14,
            textDecoration: "none",
            cursor: "pointer",
          }}
        >
          View all
        </Typography>
      </Box>

      {loading && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            py: 2,
          }}
        >
          <CircularProgress size={22} />
        </Box>
      )}

      {!loading && error && (
        <Typography color="error">
          {error}
        </Typography>
      )}

      {!loading && !error && (
        <List sx={{ p: 0 }}>
          {uniqueHistory
            .slice(0, 5)
            .map((item) => (
              <ListItem
                key={item.id}
                sx={{
                  px: 0,
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 34,
                  }}
                >
                  <HistoryRoundedIcon
                    sx={{
                      fontSize: 18,
                      color: "#64748B",
                    }}
                  />
                </ListItemIcon>

                <ListItemText
                  primary={item.query}
                />
              </ListItem>
            ))}
        </List>
      )}
    </Paper>
  );
}

export default SearchHistory;