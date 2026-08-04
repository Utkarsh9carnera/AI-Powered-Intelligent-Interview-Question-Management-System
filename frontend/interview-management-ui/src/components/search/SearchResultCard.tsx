import { useNavigate } from "react-router-dom";

import {
  Box,
  Card,
  CardContent,
  Chip,
  Typography,
} from "@mui/material";

type SearchResultCardProps = {
  id: string;
  number: number;
  title: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
};

function SearchResultCard({
  id,
  number,
  title,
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
      onClick={() =>
        navigate(`/questions/${id}`)
      }
      sx={{
        mb: 2,
        borderRadius: 3,
        border: "1px solid #E5E7EB",
        cursor: "pointer",
        transition: "0.2s",
        "&:hover": {
          borderColor: "#2563EB",
          boxShadow: 2,
        },
      }}
    >
      <CardContent>
        <Box>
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
        </Box>
      </CardContent>
    </Card>
  );
}

export default SearchResultCard;