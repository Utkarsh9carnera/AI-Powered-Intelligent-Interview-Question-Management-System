import {
  Box,
  IconButton,
  InputAdornment,
  OutlinedInput,
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

type Props = {
  search: string;
  onSearchChange: (value: string) => void;
  onClearHistory: () => void;
};

function SearchHistoryFilters({
  search,
  onSearchChange,
  onClearHistory,
}: Props) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        mb: 3,
        alignItems: "center",
      }}
    >
      <OutlinedInput
        fullWidth
        value={search}
        onChange={(e) =>
          onSearchChange(e.target.value)
        }
        placeholder="Search your history..."
        startAdornment={
          <InputAdornment position="start">
            <SearchRoundedIcon
              sx={{
                color: "#94A3B8",
              }}
            />
          </InputAdornment>
        }
        sx={{
          height: 56,
          borderRadius: 2,
          bgcolor: "#FFFFFF",
        }}
      />

      <IconButton
        onClick={onClearHistory}
        sx={{
          width: 56,
          height: 56,
          border: "1px solid #E5E7EB",
          borderRadius: 2,
        }}
      >
        <DeleteOutlineRoundedIcon />
      </IconButton>
    </Box>
  );
}

export default SearchHistoryFilters;