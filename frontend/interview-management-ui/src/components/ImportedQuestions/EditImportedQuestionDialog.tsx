import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  TextField,
} from "@mui/material";

import type { ImportedQuestion } from "../../types/importedQuestion";

type Props = {
  open: boolean;
  question: ImportedQuestion | null;
  onClose: () => void;
  onSave: (data: any) => void;
};

function EditImportedQuestionDialog({
  open,
  question,
  onClose,
  onSave,
}: Props) {
  const [formData, setFormData] = useState({
    question: "",
    description: "",
    answer: "",
    codeExample: "",
    organization: "",
    manager: "",
    programmingLanguage: "",
    framework: "",
    concept: "",
    difficulty: "",
    library: "",
  });

  useEffect(() => {
    if (question) {
      setFormData({
        question: question.question ?? "",
        description: question.description ?? "",
        answer: question.answer ?? "",
        codeExample: question.codeExample ?? "",
        organization: question.organization ?? "",
        manager: question.manager ?? "",
        programmingLanguage:
          question.programmingLanguage ?? "",
        framework: question.framework ?? "",
        concept: question.concept ?? "",
        difficulty: question.difficulty ?? "",
        library: question.library ?? "",
      });
    }
  }, [question]);

  const handleChange =
    (field: string) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));
    };

  const handleSave = () => {
    onSave(formData);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle>
        Edit Imported Question
      </DialogTitle>

      <DialogContent>
        <Grid
          container
          spacing={2}
          sx={{ mt: 1 }}
        >
          <Grid size={12}>
            <TextField
              fullWidth
              label="Question"
              value={formData.question}
              onChange={handleChange("question")}
            />
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              multiline
              minRows={3}
              label="Description"
              value={formData.description}
              onChange={handleChange(
                "description"
              )}
            />
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              multiline
              minRows={5}
              label="Answer"
              value={formData.answer}
              onChange={handleChange("answer")}
            />
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              multiline
              minRows={8}
              label="Code Example"
              value={formData.codeExample}
              onChange={handleChange(
                "codeExample"
              )}
            />
          </Grid>

          <Grid size={6}>
            <TextField
              fullWidth
              label="Organization"
              value={formData.organization}
              onChange={handleChange(
                "organization"
              )}
            />
          </Grid>

          <Grid size={6}>
            <TextField
              fullWidth
              label="Manager"
              value={formData.manager}
              onChange={handleChange("manager")}
            />
          </Grid>

          <Grid size={6}>
            <TextField
              fullWidth
              label="Programming Language"
              value={
                formData.programmingLanguage
              }
              onChange={handleChange(
                "programmingLanguage"
              )}
            />
          </Grid>

          <Grid size={6}>
            <TextField
              fullWidth
              label="Framework"
              value={formData.framework}
              onChange={handleChange(
                "framework"
              )}
            />
          </Grid>

          <Grid size={6}>
            <TextField
              fullWidth
              label="Concept"
              value={formData.concept}
              onChange={handleChange("concept")}
            />
          </Grid>

          <Grid size={6}>
            <TextField
              fullWidth
              label="Difficulty"
              value={formData.difficulty}
              onChange={handleChange(
                "difficulty"
              )}
            />
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              label="Library"
              value={formData.library}
              onChange={handleChange("library")}
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
        >
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default EditImportedQuestionDialog;