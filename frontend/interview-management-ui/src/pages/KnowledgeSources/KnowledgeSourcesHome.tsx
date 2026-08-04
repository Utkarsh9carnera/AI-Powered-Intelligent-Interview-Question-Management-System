import { useEffect, useMemo, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import CloudUploadRoundedIcon from "@mui/icons-material/CloudUploadRounded";

import StatsCards from "../../components/KnowledgeSources/StatsCards";
import SearchToolbar from "../../components/KnowledgeSources/SearchToolbar";
import UploadTable from "../../components/KnowledgeSources/UploadTable";
import UploadDialog from "../../components/KnowledgeSources/UploadDialog";

import { getAllSpreadsheets } from "../../api/spreadsheetApi";

interface Spreadsheet {
  id: string;
  fileName: string;
  uploadedBy: string;
  uploadedAt: string;
  status: string;
}

function KnowledgeSourcesHome() {
  const [openUploadDialog, setOpenUploadDialog] = useState(false);

  const [spreadsheets, setSpreadsheets] = useState<Spreadsheet[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const loadSpreadsheets = async () => {
    try {
      setLoading(true);

      const data = await getAllSpreadsheets();

      setSpreadsheets(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSpreadsheets();
  }, []);

  const filteredSpreadsheets = useMemo(() => {
    return spreadsheets.filter((item) => {
      const matchesSearch =
        item.fileName.toLowerCase().includes(searchText.toLowerCase()) ||
        item.uploadedBy.toLowerCase().includes(searchText.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [spreadsheets, searchText, statusFilter]);

  return (
    <Box
      sx={{
        flex: 1,
        bgcolor: "#F9FBFD",
        minHeight: "100vh",
        p: 4,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: "#111827",
            }}
          >
            Knowledge Sources
          </Typography>

          <Typography
            sx={{
              mt: 1,
              color: "#6B7280",
              fontSize: 16,
            }}
          >
            Manage uploaded spreadsheets and knowledge sources for AI interview
            question generation.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<CloudUploadRoundedIcon />}
          onClick={() => setOpenUploadDialog(true)}
          sx={{
            textTransform: "none",
            borderRadius: 2,
            px: 3,
            py: 1.2,
            fontWeight: 600,
            boxShadow: "none",
          }}
        >
          Upload Spreadsheet
        </Button>
      </Box>

      <UploadDialog
  open={openUploadDialog}
  onClose={() => setOpenUploadDialog(false)}
  onUploadSuccess={loadSpreadsheets}
/>

      <StatsCards data={spreadsheets} />

      <SearchToolbar
        searchText={searchText}
        statusFilter={statusFilter}
        onSearchChange={setSearchText}
        onStatusChange={setStatusFilter}
      />

      <UploadTable
        data={filteredSpreadsheets}
        loading={loading}
      />
    </Box>
  );
}

export default KnowledgeSourcesHome;