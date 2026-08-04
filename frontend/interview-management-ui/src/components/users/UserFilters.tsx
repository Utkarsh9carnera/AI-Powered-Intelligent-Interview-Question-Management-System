import {
  Box,
  Paper,
  InputBase,
} from "@mui/material";

import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";

type UserFiltersProps = {
  search: string;
  onSearchChange: (value: string) => void;
};

function UserFilters({
  search,
  onSearchChange,
}: UserFiltersProps) {
  return (
    <Box
      sx={{
        mt: 4,
        mb: 3,
      }}
    >
      <Paper
        variant="outlined"
        sx={{
          display: "flex",
          alignItems: "center",
          px: 2,
          py: 1,
          borderRadius: 2,
        }}
      >
        <SearchOutlinedIcon
          sx={{
            color: "text.secondary",
            mr: 1,
          }}
        />

        <InputBase
          fullWidth
          placeholder="Search by name, email or username..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          sx={{
            fontSize: 16,
          }}
        />
      </Paper>
    </Box>
  );
}

export default UserFilters;