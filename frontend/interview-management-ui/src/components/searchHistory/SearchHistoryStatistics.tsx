import {
  Paper,
  Stack,
  Typography,
  Box,
} from "@mui/material";

import HistoryIcon from "@mui/icons-material/History";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import DateRangeOutlinedIcon from "@mui/icons-material/DateRangeOutlined";

type Props = {
  totalSearches: number;
  todaySearches: number;
  uniqueUsers: number;
  thisMonth: number;
};

function SearchHistoryStatistics({
  totalSearches,
  todaySearches,
  thisMonth,
}: Props) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: "1px solid #E5E7EB",
        bgcolor: "#FFFFFF",
        mb: 3,
      }}
    >
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: 18,
          mb: 3,
        }}
      >
        History Overview
      </Typography>

      <Stack spacing={3}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <HistoryIcon color="primary" />

          <Box>
            <Typography
              sx={{
                fontSize: 13,
                color: "text.secondary",
              }}
            >
              Total Searches
            </Typography>

            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 22,
              }}
            >
              {totalSearches}
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <CalendarTodayOutlinedIcon
            sx={{
              color: "#10B981",
            }}
          />

          <Box>
            <Typography
              sx={{
                fontSize: 13,
                color: "text.secondary",
              }}
            >
              This Week
            </Typography>

            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 22,
              }}
            >
              {todaySearches}
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <DateRangeOutlinedIcon
            sx={{
              color: "#8B5CF6",
            }}
          />

          <Box>
            <Typography
              sx={{
                fontSize: 13,
                color: "text.secondary",
              }}
            >
              This Month
            </Typography>

            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 22,
              }}
            >
              {thisMonth}
            </Typography>
          </Box>
        </Box>
      </Stack>
    </Paper>
  );
}

export default SearchHistoryStatistics;