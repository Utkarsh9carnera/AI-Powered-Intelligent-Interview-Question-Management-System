import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import { useQuestionStatistics } from "../../hooks/useQuestionStatistics";
import { useQuestions } from "../../hooks/useQuestions";

import type { Question } from "../../types/question";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import QuestionHeader from "./QuestionHeader";
import QuestionStatistics from "./QuestionStatistics";
import QuestionFilters from "./QuestionFilters";
import QuestionTable from "./QuestionTable";
import QuestionDialog from "./QuestionDialog";
import DeleteQuestionDialog from "./DeleteQuestionDialog";

function QuestionsPage() {
  const [globalSearch, setGlobalSearch] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [organization, setOrganization] =
  useState("");

const [Manager, setManager] =
  useState("");

const [programmingLanguage, setProgrammingLanguage] =
  useState("");

const [framework, setFramework] =
  useState("");

const [concept, setConcept] =
  useState("");

const [library, setLibrary] =
  useState("");

  const [difficulty, setDifficulty] =
    useState("");

  const [status, setStatus] =
    useState("");
  const [dialogOpen, setDialogOpen] =
    useState(false);

  const [selectedQuestion, setSelectedQuestion] =
    useState<Question>();

  const [deleteOpen, setDeleteOpen] =
    useState(false);
const [snackbar, setSnackbar] =
  useState({
    open: false,
    message: "",
    severity: "success" as
      | "success"
      | "error",
  });
  const [
    deleteQuestionItem,
    setDeleteQuestionItem,
  ] = useState<Question>();

  const user = JSON.parse(
  localStorage.getItem("user") ?? "{}"
);

console.log("User:", user);
console.log("User ID:", user.userId);
  const {
  questions,
  loading,
  error,
  totalPages,
  pageNumber,
  setPageNumber,
  createQuestion,
  updateQuestion,
  deleteQuestion,
} = useQuestions();
const { statistics } =
  useQuestionStatistics();
  const filteredQuestions = useMemo(() => {
    return questions.filter((question) => {
      const matchesSearch =
        search === "" ||
        question.title
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesOrganization =
  organization === "" ||
  question.organization === organization;

const matchesManager =
  Manager === "" ||
  question.manager ===
    Manager;

const matchesProgrammingLanguage =
  programmingLanguage === "" ||
  question.programmingLanguage ===
    programmingLanguage;

const matchesFramework =
  framework === "" ||
  question.framework === framework;

const matchesConcept =
  concept === "" ||
  question.concept === concept;

const matchesLibrary =
  library === "" ||
  question.library === library;

      const matchesDifficulty =
        difficulty === "" ||
        question.difficulty ===
          difficulty;

      const matchesStatus =
        status === "" ||
        String(question.isActive) ===
          status;

      return (
  matchesSearch &&
  matchesOrganization &&
  matchesManager &&
  matchesProgrammingLanguage &&
  matchesFramework &&
  matchesConcept &&
  matchesDifficulty &&
  matchesLibrary &&
  matchesStatus
);
    });
  }, [
    questions,
    search,
    organization,
    Manager,
    programmingLanguage,
    framework,
    concept,
    library,
    difficulty,
    status,
  ]);




  return (
    <Box
      sx={{
        p: 4,
      }}
    >
      <QuestionHeader
        search={globalSearch}
        onSearchChange={
          setGlobalSearch
        }
      />

      <Stack
        sx={{
          flexDirection: "row",
          justifyContent:
            "space-between",
          alignItems: "flex-start",
          mb: 4,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mb: 1,
            }}
          >
            Manage Questions
          </Typography>

          <Typography
            sx={{
              color:
                "text.secondary",
            }}
          >
            View, search, edit and
            organize interview
            questions.
          </Typography>
        </Box>

        <Button
          variant="contained"
          onClick={() => {
            setSelectedQuestion(
              undefined
            );
            setDialogOpen(true);
          }}
          sx={{
            px: 4,
            height: 48,
            borderRadius: 2,
            textTransform:
              "none",
          }}
        >
          + Add Question
        </Button>
      </Stack>

      <QuestionStatistics
  total={statistics.totalQuestions}
  active={statistics.activeQuestions}
  inactive={statistics.inactiveQuestions}
  organizations={statistics.organizations}
  newThisMonth={statistics.newThisMonth}
/>

      <QuestionFilters
  search={search}
  onSearchChange={setSearch}

  organization={organization}
  onOrganizationChange={setOrganization}

  Manager={Manager}
  onManagerChange={
    setManager
  }

  

  status={status}
  onStatusChange={
    setStatus
  }
/>

      {loading && (
        <Box
          sx={{
            display: "flex",
            justifyContent:
              "center",
            mt: 5,
          }}
        >
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Typography
          sx={{
            mt: 3,
            color:
              "error.main",
          }}
        >
          {error}
        </Typography>
      )}

      {!loading &&
        !error && (
          <QuestionTable
  questions={filteredQuestions}
  pageNumber={pageNumber}
  totalPages={totalPages}
  onPageChange={setPageNumber}
            onEdit={(
              question
            ) => {
              setSelectedQuestion(
                question
              );
              setDialogOpen(
                true
              );
            }}
            onDelete={(
              question
            ) => {
              setDeleteQuestionItem(
                question
              );
              setDeleteOpen(
                true
              );
            }}
          />
        )}

      <QuestionDialog
        open={dialogOpen}
        question={
          selectedQuestion
        }
      createdBy={user.userId}  
        onClose={() => {
          setDialogOpen(
            false
          );
          setSelectedQuestion(
            undefined
          );
        }}
        onSave={async (
  data
) => {
  try {
    if (
      selectedQuestion
    ) {
      await updateQuestion(
        selectedQuestion.id,
        data as any
      );

      setSnackbar({
        open: true,
        message:
          "Question updated successfully.",
        severity: "success",
      });
    } else {
      await createQuestion(
        data as any
      );

      setSnackbar({
        open: true,
        message:
          "Question created successfully.",
        severity: "success",
      });
    }

    setDialogOpen(
      false
    );

    setSelectedQuestion(
      undefined
    );
  } catch {
    setSnackbar({
      open: true,
      message:
        selectedQuestion
          ? "Failed to update question."
          : "Failed to create question.",
      severity: "error",
      
    });
  }
}}
      />

      <DeleteQuestionDialog
        open={deleteOpen}
        question={
          deleteQuestionItem
        }
        onClose={() => {
          setDeleteOpen(
            false
          );
          setDeleteQuestionItem(
            undefined
          );
        }}
        onConfirm={async () => {
  if (!deleteQuestionItem) {
    return;
  }

  try {
    await deleteQuestion(
      deleteQuestionItem.id
    );

    setSnackbar({
      open: true,
      message:
        "Question deleted successfully.",
      severity: "success",
    });

    setDeleteOpen(false);
    setDeleteQuestionItem(undefined);
  } catch (err) {
    setSnackbar({
      open: true,
      message:
        "Failed to delete question.",
      severity: "error",
    });
    setDeleteOpen(false);
setDeleteQuestionItem(undefined);
  }
}}
      />
      <Snackbar
  open={snackbar.open}
  autoHideDuration={3000}
  anchorOrigin={{
    vertical: "top",
    horizontal: "right",
  }}
  onClose={() =>
    setSnackbar((prev) => ({
      ...prev,
      open: false,
    }))
  }
>
  <Alert
    severity={snackbar.severity}
    variant="filled"
    onClose={() =>
      setSnackbar((prev) => ({
        ...prev,
        open: false,
      }))
    }
    sx={{
      width: "100%",
    }}
  >
    {snackbar.message}
  </Alert>
</Snackbar>
    </Box>
  );
}

export default QuestionsPage;