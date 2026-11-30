import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Typography,
} from "@mui/material";

type SearchResultCardProps = {
  id: string;
  number: number;
  title: string;
  description: string;
  answer: string;
  codeExample?: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
};

function SearchResultCard({
  number,
  title,
  description,
  topic,
  difficulty,
}: SearchResultCardProps) {
  const navigate = useNavigate();

  const difficultyColor =
    difficulty === "Easy"
      ? "#16A34A"
      : difficulty === "Medium"
      ? "#F59E0B"
      : "#DC2626";

  const difficultyBg =
    difficulty === "Easy"
      ? "#DCFCE7"
      : difficulty === "Medium"
      ? "#FEF3C7"
      : "#FEE2E2";

  return (
    <Card
      elevation={0}
      sx={{
        mb: 2,
        borderRadius: 3,
        border: "1px solid #E5E7EB",
        transition: "0.2s",
        "&:hover": {
          borderColor: "#2563EB",
          boxShadow: 2,
        },
      }}
    >
      <CardContent>
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: 18,
            mb: 2,
          }}
        >
          {number}. {title}
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 1,
            flexWrap: "wrap",
            mb: 2,
          }}
        >
          <Chip
            label={topic}
            size="small"
            sx={{
              bgcolor: "#EEF2FF",
              color: "#2563EB",
            }}
          />

          <Chip
            label={difficulty}
            size="small"
            sx={{
              bgcolor: difficultyBg,
              color: difficultyColor,
            }}
          />
        </Box>

        <Typography
          sx={{
            color: "#64748B",
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 3,
            overflow: "hidden",
            textOverflow: "ellipsis",
            mb: 2,
          }}
        >
          {description || "No description available."}
        </Typography>

        <Button
          size="small"
          sx={{
            p: 0,
            textTransform: "none",
            fontWeight: 600,
          }}
          onClick={() =>
            navigate(
              `/questions/${encodeURIComponent(title)}`
            )
          }
        >
          View Full Answer →
        </Button>
      </CardContent>
    </Card>
  );
}

export default SearchResultCard;