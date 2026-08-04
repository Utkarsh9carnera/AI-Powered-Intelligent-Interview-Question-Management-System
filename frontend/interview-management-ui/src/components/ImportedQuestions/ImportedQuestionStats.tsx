import {
  Box,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

import type { ImportedQuestion } from "../../types/importedQuestion";

type ImportedQuestionStatsProps = {
  data: ImportedQuestion[];
};

function ImportedQuestionStats({
  data,
}: ImportedQuestionStatsProps) {
  const totalQuestions = data.length;

  const completed = data.filter(
    (q) => q.status === "Completed"
  ).length;

  const processing = data.filter(
    (q) => q.status === "Processing"
  ).length;

  const failed = data.filter(
    (q) => q.status === "Failed"
  ).length;

  const totalSpreadsheets = new Set(
    data.map((q) => q.sourceSpreadsheet)
  ).size;

  const cards = [
    {
      title: "Total Questions",
      value: totalQuestions,
    },
    {
      title: "Source Spreadsheets",
      value: totalSpreadsheets,
    },
    {
      title: "Completed",
      value: completed,
    },
    {
      title: "Processing",
      value: processing,
    },
    {
      title: "Failed",
      value: failed,
    },
  ];

  return (
    <Grid
      container
      spacing={3}
      sx={{ mb: 4 }}
    >
      {cards.map((card) => (
        <Grid
          key={card.title}
          size={{ xs: 12, sm: 6, md: 2.4 }}
        >
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: "1px solid #E5E7EB",
            }}
          >
            <Typography
              color="text.secondary"
              sx={{
                fontSize: 14,
                mb: 1,
              }}
            >
              {card.title}
            </Typography>

            <Typography
              sx={{
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              {card.value}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}

export default ImportedQuestionStats;