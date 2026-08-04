import { useRef, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Snackbar,
  Typography,
} from "@mui/material";

import { uploadSpreadsheet } from "../../api/spreadsheetApi";

interface UploadDialogProps {
  open: boolean;
  onClose: () => void;
  onUploadSuccess: () => void;
}

function UploadDialog({
  open,
  onClose,
  onUploadSuccess,
}: UploadDialogProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] =
    useState<File | null>(null);

  const [uploading, setUploading] =
    useState(false);

  const [isDragging, setIsDragging] =
    useState(false);

  const [snackbarOpen, setSnackbarOpen] =
    useState(false);

  const [snackbarMessage, setSnackbarMessage] =
    useState("");

  const [snackbarSeverity, setSnackbarSeverity] =
    useState<"success" | "error">("success");

  const showSnackbar = (
    message: string,
    severity: "success" | "error"
  ) => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleChooseFile = () => {
    fileInputRef.current?.click();
  };

  const validateFile = (file: File) => {
    if (!file.name.toLowerCase().endsWith(".xlsx")) {
      showSnackbar(
        "Please upload a valid .xlsx spreadsheet.",
        "error"
      );
      return false;
    }

    return true;
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!validateFile(file)) return;

    setSelectedFile(file);
  };

  const handleDragOver = (
    event: React.DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (
    event: React.DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (
    event: React.DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];

    if (!file) return;

    if (!validateFile(file)) return;

    setSelectedFile(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    try {
      setUploading(true);

      const response =
        await uploadSpreadsheet(selectedFile);

      console.log(response);

      showSnackbar(
        "Spreadsheet uploaded successfully.",
        "success"
      );

      // Refresh parent page
      onUploadSuccess();

      setSelectedFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      onClose();
    } catch (error) {
      console.error(error);

      showSnackbar(
        "Spreadsheet upload failed.",
        "error"
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          Upload Spreadsheet
        </DialogTitle>

        <DialogContent>
          <Box
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            sx={{
              border: isDragging
                ? "2px dashed #1976d2"
                : "2px dashed #D1D5DB",
              backgroundColor: isDragging
                ? "#E3F2FD"
                : "transparent",
              borderRadius: 2,
              p: 5,
              mt: 2,
              textAlign: "center",
              transition: "all 0.2s ease",
            }}
          >
            <Typography
              sx={{ variant: "h6", fontWeight: 600 }}
            >
              Drag & Drop Spreadsheet
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              or click below to choose a file
            </Typography>

            <Button
              variant="outlined"
              sx={{ mt: 3 }}
              onClick={handleChooseFile}
            >
              Choose File
            </Button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx"
              hidden
              onChange={handleFileChange}
            />

            {selectedFile && (
              <Typography
                sx={{
                  mt: 3,
                  fontWeight: 600,
                }}
              >
                Selected File:
                <br />
                {selectedFile.name}
              </Typography>
            )}
          </Box>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={onClose}
            disabled={uploading}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            disabled={!selectedFile || uploading}
            onClick={handleUpload}
          >
            {uploading
              ? "Uploading..."
              : "Upload"}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() =>
          setSnackbarOpen(false)
        }
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <Alert
          severity={snackbarSeverity}
          variant="filled"
          onClose={() =>
            setSnackbarOpen(false)
          }
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
}

export default UploadDialog;