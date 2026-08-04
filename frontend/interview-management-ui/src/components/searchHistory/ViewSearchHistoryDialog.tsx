import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import type { SearchHistoryDetails } from "../../types/searchHistory";

type Props = {
  open: boolean;
  history?: SearchHistoryDetails;
  onClose: () => void;
};

function ViewSearchHistoryDialog({
  open,
  history,
  onClose,
}: Props) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle>
        Search History Details
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2}>
          <Typography>
            <strong>
              Query:
            </strong>{" "}
            {history?.query || "-"}
          </Typography>

          <Typography>
            <strong>
              Applied Filters:
            </strong>{" "}
            {history?.appliedFilters ||
              "-"}
          </Typography>

          <Typography>
            <strong>
              AI Response:
            </strong>
          </Typography>

          <Typography
            sx={{
              p: 2,
              bgcolor: "#F8FAFC",
              borderRadius: 2,
              whiteSpace:
                "pre-wrap",
            }}
          >
            {history?.aiResponse ||
              "No AI response available."}
          </Typography>

          <Divider />

          <Typography>
            <strong>
              Searched At:
            </strong>{" "}
            {history
              ? new Date(
                  history.searchedAt
                ).toLocaleString()
              : "-"}
          </Typography>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button
          variant="contained"
          onClick={onClose}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ViewSearchHistoryDialog;