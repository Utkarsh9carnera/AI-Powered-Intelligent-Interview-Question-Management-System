import {
  Box,
  Paper,
  InputBase,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";

import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";

type ImportedQuestionFiltersProps = {
  searchText: string;
  statusFilter: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
};

function ImportedQuestionFilters({
  searchText,
  statusFilter,
  onSearchChange,
  onStatusChange,
}: ImportedQuestionFiltersProps) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        mt: 4,
        mb: 3,
      }}
    >
      <Paper
        variant="outlined"
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          px: 2,
          py: 1,
          borderRadius: 2,
        }}
      >
        <SearchOutlinedIcon
          sx={{
            mr: 1,
            color: "text.secondary",
          }}
        />

        <InputBase
          fullWidth
          placeholder="Search question, organization, manager..."
          value={searchText}
          onChange={(e) =>
            onSearchChange(e.target.value)
          }
        />
      </Paper>

      <FormControl
        sx={{
          width: 180,
        }}
      >
        <Select
          value={statusFilter}
          onChange={(e) =>
            onStatusChange(e.target.value)
          }
        >
          <MenuItem value="All">
            All Status
          </MenuItem>

          <MenuItem value="Completed">
            Completed
          </MenuItem>

          <MenuItem value="Processing">
            Processing
          </MenuItem>

          <MenuItem value="Failed">
            Failed
          </MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}

export default ImportedQuestionFilters;