import { useState } from "react";

import {
  Chip,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from "@mui/material";

interface Spreadsheet {
  id: string;
  fileName: string;
  uploadedBy: string;
  uploadedAt: string;
  status: string;
}

interface UploadTableProps {
  data: Spreadsheet[];
  loading: boolean;
}

function UploadTable({
  data,
  loading,
}: UploadTableProps) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (
    _: unknown,
    newPage: number
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };

  if (loading) {
    return (
      <Paper
        sx={{
          p: 6,
          textAlign: "center",
          borderRadius: 3,
        }}
      >
        <CircularProgress />

        <Typography sx={{ mt: 2 }}>
          Loading spreadsheets...
        </Typography>
      </Paper>
    );
  }

  if (data.length === 0) {
    return (
      <Paper
        sx={{
          p: 6,
          textAlign: "center",
          borderRadius: 3,
        }}
      >
        <Typography
          sx={{ variant: "h6", fontWeight: 600 }}
        >
          No spreadsheets found
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          Upload your first spreadsheet to get started.
        </Typography>
      </Paper>
    );
  }

  return (
    <TableContainer
      component={Paper}
      elevation={1}
      sx={{
        borderRadius: 3,
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>
              <Typography sx={{ fontWeight: 600 }}>
                File Name
              </Typography>
            </TableCell>

            <TableCell>
              <Typography sx={{ fontWeight: 600 }}>
                Uploaded By
              </Typography>
            </TableCell>

            <TableCell>
              <Typography sx={{ fontWeight: 600 }}>
                Uploaded At
              </Typography>
            </TableCell>

            <TableCell>
              <Typography sx={{ fontWeight: 600 }}>
                Status
              </Typography>
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {data
            .slice(
              page * rowsPerPage,
              page * rowsPerPage + rowsPerPage
            )
            .map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.fileName}</TableCell>

                <TableCell>{row.uploadedBy}</TableCell>

                <TableCell>
                  {new Date(row.uploadedAt).toLocaleString()}
                </TableCell>

                <TableCell>
                  <Chip
                    label={row.status}
                    color={
                      row.status === "Completed"
                        ? "success"
                        : row.status === "Processing"
                        ? "warning"
                        : row.status === "Failed"
                        ? "error"
                        : "default"
                    }
                    size="small"
                  />
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>

      <TablePagination
        component="div"
        count={data.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25, 50]}
      />
    </TableContainer>
  );
}

export default UploadTable;