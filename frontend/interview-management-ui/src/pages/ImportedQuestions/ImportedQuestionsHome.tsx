import { useEffect, useMemo, useState } from "react";
import { Box, Typography } from "@mui/material";

import {
  getImportedQuestions,
  getImportedQuestionById,
  updateImportedQuestion,
  deleteImportedQuestion,
} from "../../api/importedQuestionApi";

import ImportedQuestionStats from "../../components/ImportedQuestions/ImportedQuestionStats";
import ImportedQuestionFilters from "../../components/ImportedQuestions/ImportedQuestionFilters";
import ImportedQuestionTable from "../../components/ImportedQuestions/ImportedQuestionTable";
import ViewImportedQuestionDialog from "../../components/ImportedQuestions/ViewImportedQuestionDialog";
import EditImportedQuestionDialog from "../../components/ImportedQuestions/EditImportedQuestionDialog";
import type { ImportedQuestion } from "../../types/importedQuestion";

function ImportedQuestionsHome() {
  const [questions, setQuestions] = useState<ImportedQuestion[]>([]);
  const [loading, setLoading] = useState(true);
const [page, setPage] = useState(0);

const [rowsPerPage, setRowsPerPage] = useState(10);

const [totalItems, setTotalItems] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // View Dialog
  const [openViewDialog, setOpenViewDialog] = useState(false);

  // Edit Dialog (for next step)
  const [openEditDialog, setOpenEditDialog] = useState(false);

  const [selectedQuestion, setSelectedQuestion] =
    useState<ImportedQuestion | null>(null);

  const loadQuestions = async () => {
    try {
      setLoading(true);

      const data = await getImportedQuestions(
  page + 1,
  rowsPerPage
);

setQuestions(data.items);

setTotalItems(data.totalItems);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  loadQuestions();
}, [page, rowsPerPage]);

  // -------------------------
  // View Question
  // -------------------------
  const handleView = async (id: string) => {
    try {
      const question = await getImportedQuestionById(id);

      setSelectedQuestion(question);
      setOpenViewDialog(true);
    } catch (error) {
      console.error(error);
    }
  };

  // -------------------------
  // Edit Question
  // -------------------------
  const handleEdit = async (id: string) => {
    try {
      const question = await getImportedQuestionById(id);

      setSelectedQuestion(question);
      setOpenEditDialog(true);
    } catch (error) {
      console.error(error);
    }
  };
  const handleSave = async (formData: any) => {
  if (!selectedQuestion) return;

  try {
    await updateImportedQuestion(selectedQuestion.id, {
      question: formData.question,
      description: formData.description,
      answer: formData.answer,
      codeExample: formData.codeExample,
      metadata: {
        Organization: formData.organization,
        Manager: formData.manager,
        ProgrammingLanguage:
          formData.programmingLanguage,
        Framework: formData.framework,
        Concept: formData.concept,
        Difficulty: formData.difficulty,
        Library: formData.library,
      },
    });

    setOpenEditDialog(false);
    setSelectedQuestion(null);

    await loadQuestions();
  } catch (error) {
    console.error(error);
  }
};
const handleDelete = async (id: string) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this question?"
  );

  if (!confirmed) return;

  try {
    await deleteImportedQuestion(id);

    await loadQuestions();
  } catch (error) {
    console.error(error);
  }
};
const handlePageChange = (
  event: unknown,
  newPage: number
) => {
  setPage(newPage);
};

const handleRowsPerPageChange = (
  event: React.ChangeEvent<HTMLInputElement>
) => {
  setRowsPerPage(parseInt(event.target.value, 10));
  setPage(0);
};
  const filteredQuestions = useMemo(() => {
    return questions.filter((question) => {
      const matchesSearch =
        question.question
          .toLowerCase()
          .includes(searchText.toLowerCase()) ||
        question.organization
          .toLowerCase()
          .includes(searchText.toLowerCase()) ||
        question.manager
          .toLowerCase()
          .includes(searchText.toLowerCase()) ||
        question.sourceSpreadsheet
          .toLowerCase()
          .includes(searchText.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        question.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [questions, searchText, statusFilter]);

  return (
    <Box
      sx={{
        flex: 1,
        bgcolor: "#F9FBFD",
        minHeight: "100vh",
        p: 4,
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          mb: 1,
        }}
      >
        Imported Questions
      </Typography>

      <Typography
        sx={{
          color: "text.secondary",
          mb: 4,
        }}
      >
        View and manage all questions imported from spreadsheets.
      </Typography>

      <ImportedQuestionStats data={questions} />

      <ImportedQuestionFilters
        searchText={searchText}
        statusFilter={statusFilter}
        onSearchChange={setSearchText}
        onStatusChange={setStatusFilter}
      />

      <ImportedQuestionTable
  data={filteredQuestions}
  loading={loading}
  page={page}
  rowsPerPage={rowsPerPage}
  totalItems={totalItems}
  onPageChange={handlePageChange}
  onRowsPerPageChange={handleRowsPerPageChange}
  onView={handleView}
  onEdit={handleEdit}
  onDelete={handleDelete}
/>

      <ViewImportedQuestionDialog
        open={openViewDialog}
        onClose={() => {
          setOpenViewDialog(false);
          setSelectedQuestion(null);
        }}
        question={selectedQuestion}
      />
      <EditImportedQuestionDialog
  open={openEditDialog}
  question={selectedQuestion}
  onClose={() => {
    setOpenEditDialog(false);
    setSelectedQuestion(null);
  }}
  onSave={handleSave}
/>

      {/* Edit Dialog will be added in the next step */}
    </Box>
  );
}

export default ImportedQuestionsHome;