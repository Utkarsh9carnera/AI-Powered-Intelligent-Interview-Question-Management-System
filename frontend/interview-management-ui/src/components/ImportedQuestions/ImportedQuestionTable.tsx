import {
  Chip,
  CircularProgress,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Tooltip,
  Box,
} from "@mui/material";
import { TablePagination } from "@mui/material";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

import type { ImportedQuestion } from "../../types/importedQuestion";

type ImportedQuestionTableProps = {
  data: ImportedQuestion[];
  loading: boolean;

  page: number;
  rowsPerPage: number;
  totalItems: number;

  onPageChange: (
    event: unknown,
    newPage: number
  ) => void;

  onRowsPerPageChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;

  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

function ImportedQuestionTable({
  data,
  loading,
  page,
  rowsPerPage,
  totalItems,
  onPageChange,
  onRowsPerPageChange,
  onView,
  onEdit,
  onDelete,
}: ImportedQuestionTableProps) {
  if (loading) {
    return (
      <Paper
        sx={{
          mt: 3,
          p: 6,
          textAlign: "center",
          borderRadius: 3,
        }}
      >
        <CircularProgress />

        <Typography sx={{ mt: 2 }}>
          Loading imported questions...
        </Typography>
      </Paper>
    );
  }

  if (data.length === 0) {
    return (
      <Paper
        sx={{
          mt: 3,
          p: 6,
          textAlign: "center",
          borderRadius: 3,
        }}
      >
        <Typography variant="h6">
          No imported questions found.
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper
      sx={{
        mt: 3,
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <TableContainer>
        <Table>
          <TableHead
            sx={{
              "& .MuiTableCell-root": {
                fontWeight: 700,
                bgcolor: "#FAFAFA",
              },
            }}
          >
            <TableRow>
              <TableCell sx={{ width: 320 }}>
                Question
              </TableCell>

              <TableCell>Organization</TableCell>

              <TableCell>Manager</TableCell>

              <TableCell sx={{ width: 190 }}>
                Spreadsheet
              </TableCell>

              <TableCell>Status</TableCell>

              <TableCell sx={{ width: 120 }}>
                Imported On
              </TableCell>

              <TableCell
                align="center"
                sx={{ width: 110 }}
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {data.map((question) => (
              <TableRow key={question.id}>
                <TableCell sx={{ maxWidth: 320 }}>
                  <Tooltip
                    title={question.question}
                    arrow
                  >
                    <Typography
                      noWrap
                      sx={{
                        fontWeight: 500,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {question.question}
                    </Typography>
                  </Tooltip>
                </TableCell>

                <TableCell sx={{ fontWeight: 500 }}>
                  {question.organization || "-"}
                </TableCell>

                <TableCell sx={{ fontWeight: 500 }}>
                  {question.manager || "-"}
                </TableCell>

                <TableCell>
                  <Tooltip
                    title={question.sourceSpreadsheet}
                    arrow
                  >
                    <Typography
                      noWrap
                      sx={{
                        maxWidth: 180,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {question.sourceSpreadsheet}
                    </Typography>
                  </Tooltip>
                </TableCell>

                <TableCell>
                  <Chip
                    size="small"
                    label={question.status}
                    color={
                      question.status === "Completed"
                        ? "success"
                        : question.status === "Processing"
                        ? "warning"
                        : question.status === "Failed"
                        ? "error"
                        : "default"
                    }
                  />
                </TableCell>

                {/* Imported On */}
                <TableCell>
                  {new Date(
                    question.importedAt
                  ).toLocaleDateString()}
                </TableCell>

                {/* Actions */}
                <TableCell align="center">
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: 0.25,
                    }}
                  >
                    <Tooltip title="View Question">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() =>
                          onView(question.id)
                        }
                      >
                        <VisibilityOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Edit Question">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() =>
                          onEdit(question.id)
                        }
                      >
                        <EditOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Delete Question">
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() =>
                          onDelete(question.id)
                        }
                      >
                        <DeleteOutlineRoundedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={totalItems}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={onPageChange}
        onRowsPerPageChange={onRowsPerPageChange}
        rowsPerPageOptions={[5, 10, 25, 50]}
      />
    </Paper>
  );
}

export default ImportedQuestionTable;