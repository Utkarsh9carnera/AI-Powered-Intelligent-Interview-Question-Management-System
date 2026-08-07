import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Stack,
  Divider,
  Paper,
} from "@mui/material";

import type { ImportedQuestion } from "../../types/importedQuestion";

type Props = {
  open: boolean;
  onClose: () => void;
  question: ImportedQuestion | null;
};

function ViewImportedQuestionDialog({
  open,
  onClose,
  question,
}: Props) {
  if (!question) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>
        Imported Question
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2}>
          <Typography sx={{ fontWeight: 600 }}>
            Question
          </Typography>

          <Typography>
            {question.question}
          </Typography>

          <Divider />

          <Typography sx={{ fontWeight: 600 }}>
            Description
          </Typography>

          <Typography>
            {question.description || "-"}
          </Typography>

          <Divider />

          <Typography sx={{ fontWeight: 600 }}>
            Answer
          </Typography>

          <Typography
            sx={{
              whiteSpace: "pre-wrap",
            }}
          >
            {question.answer || "-"}
          </Typography>

          <Divider />

          <Typography sx={{ fontWeight: 600 }}>
            Code Example
          </Typography>

          <Paper
            variant="outlined"
            sx={{
              p: 2,
              bgcolor: "#F8FAFC",
              overflowX: "auto",
            }}
          >
            <pre
              style={{
                margin: 0,
                whiteSpace: "pre-wrap",
                fontFamily: "Consolas",
              }}
            >
              {question.codeExample || "-"}
            </pre>
          </Paper>

          <Divider />

          <Typography sx={{ fontWeight: 600 }}>
            <strong>Organization:</strong>{" "}
            {question.organization}
          </Typography>

          <Typography>
            <strong>Manager:</strong>{" "}
            {question.manager}
          </Typography>

          <Typography>
  <strong>Programming Language:</strong>{" "}
  {question.programmingLanguage || "-"}
</Typography>

          <Typography>
            <strong>Framework:</strong>{" "}
            {question.framework || "-"}
          </Typography>

          <Typography>
            <strong>Concept:</strong>{" "}
            {question.concept || "-"}
          </Typography>

          <Typography>
            <strong>Difficulty:</strong>{" "}
            {question.difficulty || "-"}
          </Typography>

          <Typography>
            <strong>Library:</strong>{" "}
            {question.library || "-"}
          </Typography>

          <Divider />

          <Typography>
            <strong>Spreadsheet:</strong>{" "}
            {question.sourceSpreadsheet}
          </Typography>

          <Typography>
            <strong>Status:</strong>{" "}
            {question.status}
          </Typography>

          <Typography>
            <strong>Imported On:</strong>{" "}
            {new Date(
              question.importedAt
            ).toLocaleString()}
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

export default ViewImportedQuestionDialog;