import {
  Box,
  Button,
  InputBase,
  MenuItem,
  Paper,
  Select,
} from "@mui/material";
import { useEffect, useState } from "react";
import metadataService from "../../services/metadataService";
import type { FilterOptions } from "../../types/metadata";

import SearchIcon from "@mui/icons-material/Search";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";

type QuestionFiltersProps = {
  search: string;
  onSearchChange: (value: string) => void;

  organization: string;
  onOrganizationChange: (value: string) => void;

  Manager: string;
  onManagerChange: (
    value: string
  ) => void;

 

  status: string;
  onStatusChange: (
    value: string
  ) => void;
};

function QuestionFilters({
  search,
  onSearchChange,

  organization,
  onOrganizationChange,

  Manager,
  onManagerChange,

 

  status,
  onStatusChange,
}: QuestionFiltersProps) {
  const [filterOptions, setFilterOptions] =
  useState<FilterOptions>({
    organizations: [],
    managers: [],
    statuses: [],
  });

useEffect(() => {
  const loadFilters = async () => {
    try {
      const response =
        await metadataService.getFilterOptions();

      setFilterOptions(response.data.data);
    } catch (error) {
      console.error(
        "Failed to load filter options",
        error
      );
    }
  };

  loadFilters();
}, []);
  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        mb: 4,
        alignItems: "center",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          border: "1px solid #E5E7EB",
          borderRadius: 2,
          px: 2,
          height: 48,
        }}
      >
        <SearchIcon
          sx={{
            color: "#94A3B8",
          }}
        />

        <InputBase
          placeholder="Search questions..."
          value={search}
          onChange={(e) =>
            onSearchChange(e.target.value)
          }
          sx={{
            ml: 2,
            flex: 1,
          }}
        />
      </Paper>

           <Select
  value={organization}
  displayEmpty
  renderValue={(selected) =>
    selected || "Organization"
  }
  onChange={(e) =>
    onOrganizationChange(e.target.value)
  }
  size="small"
  sx={{
    width: 180,
    height: 48,
  }}
>
        <MenuItem value="">
          All Organizations
        </MenuItem>

        {filterOptions.organizations.map(org => (
  <MenuItem key={org} value={org}>
    {org}
  </MenuItem>
))}
      </Select>

     <Select
  value={Manager}
  displayEmpty
  renderValue={(selected) =>
    selected || "Manager"
  }
  onChange={(e) =>
    onManagerChange(e.target.value)
  }
  size="small"
  sx={{
    width: 180,
    height: 48,
  }}
>
        <MenuItem value="">
          All Managers
        </MenuItem>

        {filterOptions.managers.map(manager => (
  <MenuItem key={manager} value={manager}>
    {manager}
  </MenuItem>
))}
      </Select>

      

      

      

      
     <Select
  value={status}
  displayEmpty
  renderValue={(selected) => {
    if (selected === "") return "Status";
    return selected === "true"
      ? "Active"
      : "Inactive";
  }}
  onChange={(e) =>
    onStatusChange(e.target.value)
  }
  size="small"
  sx={{
    width: 150,
    height: 48,
  }}
>
        <MenuItem value="">
          All Status
        </MenuItem>

        {filterOptions.statuses.map(status => (
  <MenuItem
    key={status}
    value={status === "Active" ? "true" : "false"}
  >
    {status}
  </MenuItem>
))}
      </Select>

      
    </Box>
  );
}

export default QuestionFilters;