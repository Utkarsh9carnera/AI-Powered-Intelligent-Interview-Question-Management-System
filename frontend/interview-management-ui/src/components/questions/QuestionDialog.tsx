import { useEffect, useState } from "react";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";

import type { Question } from "../../types/question";
import { useMetadata } from "../../hooks/useMetadata";

import type {
  CreateQuestionRequest,
  UpdateQuestionRequest,
} from "../../services/questionService";

type QuestionDialogProps = {
  open: boolean;

  onClose: () => void;

  onSave: (
    data:
      | CreateQuestionRequest
      | UpdateQuestionRequest
  ) => Promise<void>;

  question?: Question;

  createdBy?: string;
};

function QuestionDialog({
  open,
  onClose,
  onSave,
  question,
  createdBy,
}: QuestionDialogProps) {
  const { metadata } = useMetadata();

  const [title, setTitle] = useState("");

  const [description, setDescription] =
    useState("");

  const [answer, setAnswer] =
    useState("");
    const [codeExample, setCodeExample] = useState("");

  const [selectedOrganization, setSelectedOrganization] =
    useState("");

  const [
    selectedManager,
    setSelectedManager,
  ] = useState("");

  const [
    selectedProgrammingLanguage,
    setSelectedProgrammingLanguage,
  ] = useState("");

  const [selectedFramework, setSelectedFramework] =
    useState("");

  const [selectedConcept, setSelectedConcept] =
    useState("");

  const [
    selectedDifficulty,
    setSelectedDifficulty,
  ] = useState("");

  const [selectedLibrary, setSelectedLibrary] =
    useState("");

  const [saving, setSaving] =
    useState(false);

  const [errors, setErrors] = useState({
    title: false,
    description: false,
    answer: false,
    organization: false,
    Manager: false,
    
    concept: false,
    difficulty: false,
    
  });

  useEffect(() => {
    if (question) {
      setTitle(question.title);
      setDescription(question.description);
      setAnswer(question.answer);
setCodeExample(question.codeExample ?? "");
      setSelectedOrganization(
        question.organization
      );

      setSelectedManager(
        question.manager
      );

      setSelectedProgrammingLanguage(
        question.programmingLanguage
      );

      setSelectedFramework(
        question.framework
      );

      setSelectedConcept(
        question.concept
      );

      setSelectedDifficulty(
        question.difficulty
      );

      setSelectedLibrary(
        question.library
      );
    } else {
      setTitle("");
      setDescription("");
      setAnswer("");
setCodeExample("");
      setSelectedOrganization("");

      setSelectedManager("");

      setSelectedProgrammingLanguage("");

      setSelectedFramework("");

      setSelectedConcept("");

      setSelectedDifficulty("");

      setSelectedLibrary("");
    }

    setErrors({
      title: false,
      description: false,
      answer: false,
      organization: false,
      Manager: false,
      
      concept: false,
      difficulty: false,
    });

    setSaving(false);
  }, [question, open]);

  const organizations = metadata.filter(
    (m) => m.type === "Organization"
  );

  const Managers = metadata.filter(
    (m) => m.type === "Manager"
  );

  const programmingLanguages =
    metadata.filter(
      (m) =>
        m.type ===
        "Programming Language"
    );

  const frameworks = metadata.filter(
    (m) => m.type === "Framework"
  );

  const concepts = metadata.filter(
    (m) => m.type === "Concept"
  );

  const difficulties =
    metadata.filter(
      (m) =>
        m.type === "Difficulty"
    );

  const libraries = metadata.filter(
    (m) => m.type === "Library"
  );

  const handleSave = async () => {
    const validation = {
      title: title.trim() === "",
      description:
        description.trim() === "",
      answer: answer.trim() === "",
      organization:
        selectedOrganization === "",
      Manager:
        selectedManager === "",
      
     
      concept:
        selectedConcept === "",
      difficulty:
        selectedDifficulty === "",
      
    };

    setErrors(validation);

    if (
      Object.values(validation).some(
        Boolean
      )
    ) {
      return;
    }

    const selectedValues = [
  selectedOrganization,
  selectedManager,
  selectedConcept,
  selectedDifficulty,
  selectedProgrammingLanguage,
  selectedFramework,
  selectedLibrary,
].filter(Boolean);

const metadataIds = metadata
  .filter((m) => selectedValues.includes(m.value))
  .map((m) => m.id);

    const payload = question
  ? ({
      title,
      description,
      answer,
      codeExample,
      metadataIds,
    } as UpdateQuestionRequest)
  : ({
      title,
      description,
      answer,
      codeExample,
      createdBy: createdBy ?? "",
      metadataIds,
    } as CreateQuestionRequest);

    try {
      setSaving(true);

      await onSave(payload);
    } finally {
      setSaving(false);
    }
  };

  const isFormValid =
  title.trim() !== "" &&
  description.trim() !== "" &&
  answer.trim() !== "" &&
  selectedOrganization !== "" &&
  selectedManager !== "" &&
  selectedConcept !== "" &&
  selectedDifficulty !== "";
  return (
    <Dialog
      open={open}
      onClose={
        saving ? undefined : onClose
      }
      fullWidth
      maxWidth="md"
    >
      <DialogTitle>
        {question
          ? "Edit Question"
          : "Add Question"}
      </DialogTitle>

      <DialogContent>
        <Stack
          spacing={3}
          sx={{ mt: 2 }}
        >
          <TextField
            label="Question Title *"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            error={errors.title}
            helperText={
              errors.title
                ? "Question title is required."
                : ""
            }
            fullWidth
          />

          <TextField
            label="Description *"
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
            error={errors.description}
            helperText={
              errors.description
                ? "Description is required."
                : ""
            }
            multiline
            rows={3}
            fullWidth
          />

          <TextField
            label="Answer *"
            value={answer}
            onChange={(e) =>
              setAnswer(e.target.value)
            }
            error={errors.answer}
            helperText={
              errors.answer
                ? "Answer is required."
                : ""
            }
            multiline
            rows={5}
            fullWidth
          />
<TextField
  label="Code Example"
  value={codeExample}
  onChange={(e) =>
    setCodeExample(e.target.value)
  }
  multiline
  rows={8}
  fullWidth
/>
          <FormControl
            fullWidth
            error={
              errors.organization
            }
          >
            <InputLabel>
              Organization *
            </InputLabel>

            <Select
              value={
                selectedOrganization
              }
              label="Organization *"
              onChange={(e) =>
                setSelectedOrganization(
                  e.target.value
                )
              }
            >
              {organizations.map(
                (organization) => (
                  <MenuItem
                    key={
                      organization.id
                    }
                    value={
                      organization.value
                    }
                  >
                    {
                      organization.value
                    }
                  </MenuItem>
                )
              )}
            </Select>

            <FormHelperText>
              {errors.organization
                ? "Please select an organization."
                : ""}
            </FormHelperText>
          </FormControl>

          <FormControl
            fullWidth
            error={
              errors.Manager
            }
          >
            <InputLabel>
              Manager *
            </InputLabel>

            <Select
              value={
                selectedManager
              }
              label="Manager *"
              onChange={(e) =>
                setSelectedManager(
                  e.target.value
                )
              }
            >
              {Managers.map(
                (manager) => (
                  <MenuItem
                    key={manager.id}
                    value={
                      manager.value
                    }
                  >
                    {manager.value}
                  </MenuItem>
                )
              )}
            </Select>

            <FormHelperText>
              {errors.Manager
                ? "Please select a Manager."
                : ""}
            </FormHelperText>
          </FormControl>
                    <FormControl
            fullWidth
            error={false}
          >
            <InputLabel>
              Programming Language *
            </InputLabel>

            <Select
              value={
                selectedProgrammingLanguage
              }
              label="Programming Language *"
              onChange={(e) =>
                setSelectedProgrammingLanguage(
                  e.target.value
                )
              }
            >
              {programmingLanguages.map(
                (language) => (
                  <MenuItem
                    key={language.id}
                    value={
                      language.value
                    }
                  >
                    {language.value}
                  </MenuItem>
                )
              )}
            </Select>

            <FormHelperText />
          </FormControl>

          <FormControl
            fullWidth
            error={false}
          >
            <InputLabel>
              Framework *
            </InputLabel>

            <Select
              value={
                selectedFramework
              }
              label="Framework *"
              onChange={(e) =>
                setSelectedFramework(
                  e.target.value
                )
              }
            >
              {frameworks.map(
                (framework) => (
                  <MenuItem
                    key={
                      framework.id
                    }
                    value={
                      framework.value
                    }
                  >
                    {
                      framework.value
                    }
                  </MenuItem>
                )
              )}
            </Select>

            <FormHelperText />
          </FormControl>

          <FormControl
            fullWidth
            error={
              errors.concept
            }
          >
            <InputLabel>
              Concept *
            </InputLabel>

            <Select
              value={
                selectedConcept
              }
              label="Concept *"
              onChange={(e) =>
                setSelectedConcept(
                  e.target.value
                )
              }
            >
              {concepts.map(
                (concept) => (
                  <MenuItem
                    key={
                      concept.id
                    }
                    value={
                      concept.value
                    }
                  >
                    {
                      concept.value
                    }
                  </MenuItem>
                )
              )}
            </Select>

            <FormHelperText />
          </FormControl>

          <FormControl
            fullWidth
            error={
              errors.difficulty
            }
          >
            <InputLabel>
              Difficulty *
            </InputLabel>

            <Select
              value={
                selectedDifficulty
              }
              label="Difficulty *"
              onChange={(e) =>
                setSelectedDifficulty(
                  e.target.value
                )
              }
            >
              {difficulties.map(
                (
                  difficulty
                ) => (
                  <MenuItem
                    key={
                      difficulty.id
                    }
                    value={
                      difficulty.value
                    }
                  >
                    {
                      difficulty.value
                    }
                  </MenuItem>
                )
              )}
            </Select>

            <FormHelperText>
              {errors.difficulty
                ? "Please select a difficulty."
                : ""}
            </FormHelperText>
          </FormControl>
                    <FormControl
  fullWidth
  error={false}
>
            <InputLabel>
              Library *
            </InputLabel>

            <Select
              value={selectedLibrary}
              label="Library *"
              onChange={(e) =>
                setSelectedLibrary(
                  e.target.value
                )
              }
            >
              {libraries.map(
                (library) => (
                  <MenuItem
                    key={library.id}
                    value={library.value}
                  >
                    {library.value}
                  </MenuItem>
                )
              )}
            </Select>

            <FormHelperText />
          </FormControl>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={onClose}
          disabled={saving}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
          disabled={
            !isFormValid ||
            saving
          }
        >
          {saving
            ? "Saving..."
            : question
            ? "Update"
            : "Create"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default QuestionDialog;