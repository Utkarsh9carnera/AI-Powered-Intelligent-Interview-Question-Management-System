import {
  Chip,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  Pagination,
  Stack,
} from "@mui/material";

import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import type { Question } from "../../types/question";

type QuestionTableProps = {
  questions: Question[];
  pageNumber: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onEdit: (question: Question) => void;
  onDelete: (question: Question) => void;
};

function QuestionTable({
  questions,
  pageNumber,
  totalPages,
  onPageChange,
  onEdit,
  onDelete,
}: QuestionTableProps) {
  return (
    <>
      <Paper
        elevation={2}
        sx={{
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Question Title</TableCell>

              <TableCell>Organization</TableCell>

              <TableCell>Manager</TableCell>

              <TableCell>Status</TableCell>

              <TableCell>Created By</TableCell>

              <TableCell align="center">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {questions.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={{ py: 6 }}
                >
                  <Typography sx={{ color: "#64748B" }}>
                    No questions found.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              questions.map((question) => (
                <TableRow key={question.id}>
                  <TableCell
                    sx={{
                      maxWidth: 320,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                    title={question.title}
                  >
                    {question.title}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={question.organization}
                      size="small"
                      sx={{
                        bgcolor: "#EEF2FF",
                        color: "#2563EB",
                      }}
                    />
                  </TableCell>

                  <TableCell>
                    {question.manager}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={
                        question.isActive
                          ? "Active"
                          : "Inactive"
                      }
                      size="small"
                      sx={{
                        bgcolor: question.isActive
                          ? "#DCFCE7"
                          : "#FEE2E2",
                        color: question.isActive
                          ? "#15803D"
                          : "#DC2626",
                      }}
                    />
                  </TableCell>

                  <TableCell>
                    {question.createdByName}
                  </TableCell>

                  <TableCell align="center">
                    <IconButton
                      size="small"
                      onClick={() => onEdit(question)}
                    >
                      <EditOutlinedIcon fontSize="small" />
                    </IconButton>

                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => onDelete(question)}
                    >
                      <DeleteOutlineOutlinedIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Paper>

      <Stack
        sx={{
          mt: 3,
          alignItems: "center",
        }}
      >
        <Pagination
          page={pageNumber}
          count={totalPages}
          color="primary"
          onChange={(_, page) => onPageChange(page)}
        />
      </Stack>
    </>
  );
}

export default QuestionTable;