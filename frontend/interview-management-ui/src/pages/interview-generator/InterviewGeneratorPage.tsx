
import { useRef, useState } from "react";
import {
  Box,
  Paper,
  Button,
  Chip,
  Divider,
  CircularProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import {
  CloudUploadOutlined,
  DeleteOutlined,
  PsychologyOutlined,
  ExpandMore,
} from "@mui/icons-material";
import interviewGeneratorApi from "../../api/interviewGeneratorApi";

function InterviewGeneratorPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedExtensions = [".pdf", ".docx"];
    const extension = file.name.substring(file.name.lastIndexOf(".")).toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      setError("Please upload a PDF or DOCX file.");
      setSelectedFile(null);
      setResult(null);
      event.target.value = "";
      return;
    }

    setError("");
    setResult(null);
    setSelectedFile(file);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setError("");
    setResult(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const data =
        await interviewGeneratorApi.analyzeJobDescription(selectedFile);

      setResult(data);
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          (typeof err.response?.data === "string"
            ? err.response.data
            : "Failed to analyze Job Description. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  const analysis = result?.analysis ?? result;
  const skills = analysis?.skills ?? [];
  const matchedSkills = result?.matchedSkills ?? [];
  const skillQuestions = result?.skillQuestions ?? [];

  const getImportanceColor = (importance: string) => {
    switch (importance?.toLowerCase()) {
      case "high":
        return "error";
      case "medium":
        return "warning";
      case "low":
        return "success";
      default:
        return "default";
    }
  };

  const getMatchedSkill = (skillName: string) =>
    matchedSkills.find(
      (m: any) => m.skillName?.toLowerCase() === skillName?.toLowerCase()
    );

  const totalQuestions = skillQuestions.reduce(
    (total: number, skill: any) => total + (skill.questions?.length ?? 0),
    0
  );

  return (
    <Box sx={{ p: { xs: 1.25, sm: 2.5, md: 3 }, maxWidth: 1160, mx: "auto", width: "100%", overflowX: "hidden" }}>
      {/* Header */}
      <Box sx={{ fontSize: { xs: "1.5rem", sm: "1.75rem" }, fontWeight: 700, mb: 1, letterSpacing: "-0.02em" }}>
        AI Interview Generator
      </Box>

      <Box sx={{ color: "text.secondary", mb: 3 }}>
        Generate interview questions based on a job description using your existing
        question bank.
      </Box>

      {/* Upload Card */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 3.5 },
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <Box sx={{ fontSize: "1.25rem", fontWeight: 700, mb: 0.75 }}>
          Upload Job Description
        </Box>

        <Box sx={{ color: "text.secondary", mb: 2.5, lineHeight: 1.65 }}>
          Upload a PDF or DOCX file to analyze the role, identify required skills,
          and retrieve relevant questions from your question bank.
        </Box>

        {/* Upload Area */}
        <Box
          onClick={() => !loading && fileInputRef.current?.click()}
          sx={{
            border: "2px dashed",
            borderColor: selectedFile ? "success.main" : "primary.light",
            borderRadius: 3,
            p: { xs: 2.5, sm: 4 },
            textAlign: "center",
            cursor: loading ? "default" : "pointer",
            bgcolor: selectedFile ? "success.50" : "action.hover",
            transition: "all 0.2s ease",
            "&:hover": {
              borderColor: loading ? "divider" : "primary.main",
              bgcolor: loading ? "action.hover" : "primary.50",
              transform: loading ? "none" : "translateY(-1px)",
            },
          }}
        >
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: 2.5,
              bgcolor: "primary.50",
              color: "primary.main",
              border: "1px solid",
              borderColor: "primary.100",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 2,
            }}
          >
            <CloudUploadOutlined sx={{ fontSize: 34 }} />
          </Box>

          <Box sx={{ fontWeight: 700, fontSize: "1.05rem", mb: 0.75 }}>
            {selectedFile ? "Choose a different file" : "Select a Job Description file"}
          </Box>

          <Box sx={{ color: "text.secondary", fontSize: "0.9rem", mb: 1.5 }}>
            Click here to browse files from your device
          </Box>

          <Box sx={{ display: "flex", justifyContent: "center", gap: 1, flexWrap: "wrap", mb: 2 }}>
            <Chip label="PDF" size="small" variant="outlined" />
            <Chip label="DOCX" size="small" variant="outlined" />
            <Chip label="Job Description" size="small" variant="outlined" />
          </Box>

          <Button
            variant="outlined"
            sx={{ px: 3, py: 1, borderRadius: 2, fontWeight: 700, pointerEvents: "none" }}
            disabled={loading}
          >
            Browse Files
          </Button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.docx"
            hidden
            onChange={handleFileChange}
          />
        </Box>


        {/* Error */}
        {error && (
          <Box
            sx={{
              color: "error.main",
              mt: 2,
              p: 1.75,
              borderRadius: 2,
              bgcolor: "action.hover",
              border: "1px solid",
              borderColor: "error.light",
              lineHeight: 1.6,
            }}
          >
            {error}
          </Box>
        )}


        {/* Selected File */}
        {selectedFile && (
          <Paper
            variant="outlined"
            sx={{
              mt: 2.5,
              p: { xs: 1.5, sm: 2 },
              borderRadius: 2.5,
              borderColor: "success.main",
              bgcolor: "success.50",
              display: "flex",
              alignItems: { xs: "flex-start", sm: "center" },
              justifyContent: "space-between",
              gap: 1.5,
              flexWrap: { xs: "wrap", sm: "nowrap" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0, flex: 1 }}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  flexShrink: 0,
                  borderRadius: 2,
                  bgcolor: "success.light",
                  color: "success.dark",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: "0.7rem",
                }}
              >
                {selectedFile.name.toLowerCase().endsWith(".pdf") ? "PDF" : "DOCX"}
              </Box>
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Box sx={{ fontWeight: 600, wordBreak: "break-word", lineHeight: 1.4 }}>
                  {selectedFile.name}
                </Box>
                <Box sx={{ color: "text.secondary", fontSize: "0.85rem", mt: 0.35 }}>
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB · Ready to analyze
                </Box>
              </Box>
            </Box>
            <Button
              color="error"
              disabled={loading}
              startIcon={<DeleteOutlined />}
              onClick={handleRemoveFile}
              sx={{ borderRadius: 2, flexShrink: 0 }}
            >
              Remove
            </Button>
          </Paper>
        )}


        {/* Analyze Button */}
        <Box sx={{ display: "flex", justifyContent: { xs: "stretch", sm: "flex-end" }, mt: 2.5 }}>
          <Button
            variant="contained"
            disabled={!selectedFile || loading}
            onClick={handleAnalyze}
            startIcon={
              loading ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <PsychologyOutlined />
              )
            }
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1.15,
              width: { xs: "100%", sm: "auto" },
              fontWeight: 700,
              boxShadow: 1,
              "&:hover": { boxShadow: 3, transform: "translateY(-1px)" },
              transition: "all 150ms ease",
            }}
          >
            {loading ? "Analyzing Job Description..." : "Analyze Job Description"}
          </Button>
        </Box>
      </Paper>


      {/* Analysis Results */}
      {result && (
        <Box sx={{ mt: 3 }}>
          {/* Job Description Analysis */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 3,
              mb: 3,
            }}
          >
            <Box sx={{ mb: 2.5 }}>
              <Box sx={{ fontSize: { xs: "1.1rem", sm: "1.2rem" }, fontWeight: 700, mb: 0.5 }}>
                Job Description Analysis
              </Box>
              <Box sx={{ color: "text.secondary", fontSize: "0.9rem" }}>
                AI-generated overview of the role and experience requirements
              </Box>
            </Box>


            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                gap: 2,
                mb: analysis?.summary ? 2.5 : 0,
              }}
            >
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: "action.hover",
                  minWidth: 0,
                }}
              >
                <Box sx={{ color: "text.secondary", fontSize: "0.8rem", mb: 0.75 }}>
                  Job Title
                </Box>
                <Box sx={{ fontSize: "1.05rem", fontWeight: 700, wordBreak: "break-word" }}>
                  {analysis?.jobTitle || "Not identified"}
                </Box>
              </Box>

              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: "action.hover",
                  minWidth: 0,
                }}
              >
                <Box sx={{ color: "text.secondary", fontSize: "0.8rem", mb: 0.75 }}>
                  Experience Level
                </Box>
                <Box sx={{ fontSize: "1.05rem", fontWeight: 700, wordBreak: "break-word" }}>
                  {analysis?.experienceLevel || "Not identified"}
                </Box>
              </Box>
            </Box>

            {analysis?.summary && (
              <Box
                sx={{
                  p: 2,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2,
                }}
              >
                <Box sx={{ fontWeight: 700, mb: 1 }}>Role Summary</Box>
                <Box sx={{ color: "text.secondary", lineHeight: 1.75 }}>
                  {analysis.summary}
                </Box>
              </Box>
            )}
          </Paper>


          {/* Identified Skills */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 3,
              mb: 3,
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 1,
                mb: 2,
              }}
            >
              <Box sx={{ fontSize: { xs: "1.1rem", sm: "1.2rem" }, fontWeight: 700 }}>
                Identified Skills
              </Box>

              <Chip
                label={`${skills.length} skills identified`}
                variant="outlined"
              />
            </Box>

            {skills.length === 0 ? (
              <Box sx={{ color: "text.secondary" }}>
                No skills were identified in the analysis.
              </Box>
            ) : (
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    md: "repeat(3, 1fr)",
                  },
                  gap: 2,
                }}
              >
                {skills.map((skill: any, index: number) => {
                  const matchedSkill = getMatchedSkill(skill.name);
                  const questionCount = matchedSkill?.questionCount ?? 0;

                  return (
                    <Paper
                      key={`${skill.name}-${index}`}
                      variant="outlined"
                      sx={{
                        p: 2.25,
                        borderRadius: 2.5,
                        minHeight: 145,
                        transition: "0.2s ease",
                        "&:hover": {
                          borderColor: "primary.main",
                          boxShadow: 1,
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      <Box sx={{ fontWeight: 700, fontSize: "1rem", mb: 1.5 }}>
                        {skill.name}
                      </Box>

                      <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1, mb: 1.5 }}>
                        {skill.category && (
                          <Chip
                            label={skill.category}
                            size="small"
                            variant="outlined"
                            sx={{ borderRadius: 5 }}
                          />
                        )}
                        {skill.importance && (
                          <Chip
                            label={skill.importance}
                            size="small"
                            color={getImportanceColor(skill.importance) as any}
                            sx={{ borderRadius: 5, fontWeight: 600 }}
                          />
                        )}
                      </Box>

                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mt: "auto" }}>
                        <PsychologyOutlined
                          sx={{ fontSize: 18, color: questionCount > 0 ? "primary.main" : "text.disabled" }}
                        />
                        <Box sx={{ fontSize: "0.85rem", color: questionCount > 0 ? "text.secondary" : "text.disabled" }}>
                          {questionCount > 0 ? `${questionCount} questions available` : "No matching questions"}
                        </Box>
                      </Box>
                    </Paper>
                  );
                })}
              </Box>
            )}
          </Paper>

          {/* Retrieved Questions */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 3,
              bgcolor: "background.paper",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 1.5,
                mb: 2.5,
              }}
            >
              <Box>
                <Box sx={{ fontSize: { xs: "1.1rem", sm: "1.2rem" }, fontWeight: 700 }}>
                  Retrieved Interview Questions
                </Box>
                <Box sx={{ fontSize: "0.85rem", color: "text.secondary", mt: 0.4 }}>
                  Questions grouped by skill, with answers and examples where available.
                </Box>
              </Box>

              <Chip
                label={`${totalQuestions} questions`}
                color="primary"
                variant="outlined"
                sx={{ fontWeight: 600 }}
              />
            </Box>

            {skillQuestions.length === 0 ? (
              <Box
                sx={{
                  p: 3,
                  textAlign: "center",
                  color: "text.secondary",
                  border: "1px dashed",
                  borderColor: "divider",
                  borderRadius: 2,
                  bgcolor: "action.hover",
                }}
              >
                No questions were retrieved for this Job Description.
              </Box>
            ) : (
              skillQuestions.map((skillGroup: any, skillIndex: number) => (
                <Box key={`${skillGroup.skillName}-${skillIndex}`} sx={{ mb: 3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: 1,
                      mb: 1.5,
                      p: { xs: 1.25, sm: 1.5 },
                      borderRadius: 2,
                      bgcolor: "action.hover",
                      border: "1px solid",
                      borderColor: "divider",
                    }}
                  >
                    <Box sx={{ fontSize: "1rem", fontWeight: 700, flexGrow: 1 }}>
                      {skillGroup.skillName}
                    </Box>

                    <Chip
                      label={skillGroup.importance}
                      size="small"
                      color={getImportanceColor(skillGroup.importance) as any}
                    />

                    <Chip
                      label={`${skillGroup.questions?.length ?? 0} questions`}
                      size="small"
                      variant="outlined"
                    />
                  </Box>

                  {skillGroup.questions?.length === 0 ? (
                    <Box
                      sx={{
                        px: 1.5,
                        py: 1.25,
                        color: "text.secondary",
                        fontSize: "0.9rem",
                        borderRadius: 2,
                        bgcolor: "action.hover",
                      }}
                    >
                      No questions available for this skill.
                    </Box>
                  ) : (
                    skillGroup.questions.map(
                      (question: any, questionIndex: number) => (
                        <Accordion
                          key={question.id ?? questionIndex}
                          disableGutters
                          elevation={0}
                          sx={{
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: "12px !important",
                            mb: 1.25,
                            overflow: "hidden",
                            bgcolor: "background.paper",
                            transition: "border-color 150ms ease, box-shadow 150ms ease, transform 150ms ease",
                            "&:hover": {
                              borderColor: "primary.light",
                              boxShadow: 1,
                            },
                            "&:before": { display: "none" },
                          }}
                        >
                          <AccordionSummary
                            expandIcon={<ExpandMore />}
                            sx={{
                              px: { xs: 1.5, sm: 2 },
                              py: 0.5,
                              minHeight: 56,
                              "& .MuiAccordionSummary-content": { my: 1.5 },
                              "&.Mui-expanded": { minHeight: 56 },
                            }}
                          >
                            <Box sx={{ fontWeight: 600, lineHeight: 1.5, pr: 1 }}>
                              <Box component="span" sx={{ color: "text.secondary", mr: 1 }}>
                                {String(questionIndex + 1).padStart(2, "0")}
                              </Box>
                              {question.title}
                            </Box>
                          </AccordionSummary>

                          <AccordionDetails
                            sx={{
                              px: { xs: 1.5, sm: 2 },
                              pt: 0,
                              pb: 2,
                              borderTop: "1px solid",
                              borderColor: "divider",
                            }}
                          >
                            {question.description && (
                              <Box
                                sx={{
                                  lineHeight: 1.75,
                                  mb: 2,
                                  whiteSpace: "pre-wrap",
                                  color: "text.primary",
                                }}
                              >
                                {question.description}
                              </Box>
                            )}

                            {question.answer && (
                              <Box sx={{ mb: 2 }}>
                                <Box
                                  sx={{
                                    fontWeight: 700,
                                    fontSize: "0.9rem",
                                    mb: 1,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                  }}
                                >
                                  <Box sx={{ width: 4, height: 18, bgcolor: "success.main", borderRadius: 1 }} />
                                  Answer
                                </Box>

                                <Box
                                  sx={{
                                    color: "text.secondary",
                                    lineHeight: 1.75,
                                    whiteSpace: "pre-wrap",
                                    p: 1.5,
                                    borderRadius: 2,
                                    bgcolor: "action.hover",
                                    border: "1px solid",
                                    borderColor: "success.light",
                                  }}
                                >
                                  {question.answer}
                                </Box>
                              </Box>
                            )}

                            {question.codeExample && (
                              <Box>
                                <Box sx={{ fontWeight: 600, mb: 1 }}>
                                  Code Example
                                </Box>

                                <Box
                                  component="pre"
                                  sx={{
                                    p: 2,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    borderRadius: 2,
                                    bgcolor: "action.hover",
                                    overflowX: "auto",
                                    whiteSpace: "pre-wrap",
                                    wordBreak: "break-word",
                                    fontSize: "0.85rem",
                                    fontFamily: "monospace",
                                    lineHeight: 1.65,
                                    m: 0,
                                  }}
                                >
                                  {question.codeExample}
                                </Box>
                              </Box>
                            )}
                          </AccordionDetails>
                        </Accordion>
                      )
                    )
                  )}

                  {skillIndex < skillQuestions.length - 1 && (
                    <Divider sx={{ mt: 2 }} />
                  )}
                </Box>
              ))
            )}
          </Paper>
        </Box>
      )}
    </Box>
  );
}

export default InterviewGeneratorPage;