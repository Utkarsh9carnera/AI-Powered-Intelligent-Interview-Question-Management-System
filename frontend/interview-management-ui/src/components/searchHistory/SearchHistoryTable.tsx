import {
  useEffect,
  useState,
} from "react";

import {
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from "@mui/material";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import type { SearchHistory } from "../../types/searchHistory";

type SearchHistoryTableProps = {
  history: SearchHistory[];

  onView: (
    history: SearchHistory
  ) => void;

  onDelete: (
    history: SearchHistory
  ) => void;
};

function SearchHistoryTable({
  history,
  onView,
  onDelete,
}: SearchHistoryTableProps) {
  const [page, setPage] =
  useState(0);

const rowsPerPage = 10;

const paginatedHistory =
  history.slice(
    page * rowsPerPage,
    page * rowsPerPage +
      rowsPerPage
  );
  useEffect(() => {
  setPage(0);
}, [history]);
  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 3,
        border: "1px solid #E5E7EB",
        overflow: "hidden",
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell
              sx={{
                fontWeight: 700,
              }}
            >
              Search Query
            </TableCell>

            <TableCell
              sx={{
                fontWeight: 700,
              }}
            >
              Searched On
            </TableCell>

            <TableCell
              align="center"
              sx={{
                fontWeight: 700,
              }}
            >
              Actions
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {history.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={3}
                align="center"
                sx={{
                  py: 6,
                }}
              >
                <Typography
                  sx={{
                    color: "#64748B",
                  }}
                >
                  No search history found.
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            paginatedHistory.map((item) => (
              <TableRow
                key={item.id}
                hover
              >
                <TableCell>
  <Typography
    sx={{
      color: "#2563EB",
      cursor: "pointer",
      fontWeight: 500,
      "&:hover": {
        textDecoration: "underline",
      },
    }}
    onClick={() =>
      window.location.href = `/search?q=${encodeURIComponent(
        item.query
      )}`
    }
  >
    {item.query}
  </Typography>
</TableCell>

                <TableCell>
                  {new Date(
                    item.searchedAt
                  ).toLocaleDateString()}
                </TableCell>

                <TableCell align="center">
                  <IconButton
                    size="small"
                    onClick={() =>
                      onView(item)
                    }
                  >
                    <VisibilityOutlinedIcon fontSize="small" />
                  </IconButton>

                  <IconButton
                    size="small"
                    color="error"
                    onClick={() =>
                      onDelete(item)
                    }
                  >
                    <DeleteOutlineOutlinedIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {history.length > rowsPerPage && (
  <TablePagination
    component="div"
    count={history.length}
    page={page}
    rowsPerPage={rowsPerPage}
    rowsPerPageOptions={[10]}
    onPageChange={(_, newPage) =>
      setPage(newPage)
    }
  />
)}
    </Paper>
  );
}

export default SearchHistoryTable;