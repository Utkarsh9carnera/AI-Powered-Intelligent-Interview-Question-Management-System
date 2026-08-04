import {
  Box,
  MenuItem,
  Select,
  TextField,
  InputAdornment,
} from "@mui/material";

import type { SelectChangeEvent } from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

interface SearchToolbarProps {
  searchText: string;
  statusFilter: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

function SearchToolbar({
  searchText,
  statusFilter,
  onSearchChange,
  onStatusChange,
}: SearchToolbarProps) {
  const handleStatusChange = (
    event: SelectChangeEvent<string>
  ) => {
    onStatusChange(event.target.value);
  };

  return (
    <Box
      sx={{
        mt: 4,
        mb: 3,
        display: "flex",
        gap: 2,
        alignItems: "center",
      }}
    >
      <TextField
        fullWidth
        size="small"
        placeholder="Search by file name..."
        value={searchText}
        onChange={(e) =>
          onSearchChange(e.target.value)
        }
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon color="action" />
              </InputAdornment>
            ),
          },
        }}
      />

      <Select
        value={statusFilter}
        onChange={handleStatusChange}
        size="small"
        sx={{
          minWidth: 180,
        }}
      >
        <MenuItem value="All">All Status</MenuItem>
        <MenuItem value="Completed">Completed</MenuItem>
        <MenuItem value="Processing">Processing</MenuItem>
        <MenuItem value="Failed">Failed</MenuItem>
        <MenuItem value="Uploaded">Uploaded</MenuItem>
      </Select>
    </Box>
  );
}

export default SearchToolbar;