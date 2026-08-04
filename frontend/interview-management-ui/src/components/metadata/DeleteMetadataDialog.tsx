import { useState } from "react";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

import type { Metadata } from "../../types/metadata";

type DeleteMetadataDialogProps = {
  open: boolean;
  metadata?: Metadata;
  onClose: () => void;
  onConfirm: () => Promise<void>;
};

function DeleteMetadataDialog({
  open,
  metadata,
  onClose,
  onConfirm,
}: DeleteMetadataDialogProps) {
  const [deleting, setDeleting] =
    useState(false);

  const handleDelete =
    async () => {
      try {
        setDeleting(true);

        await onConfirm();

        onClose();
      } finally {
        setDeleting(false);
      }
    };

  const handleClose = () => {
    if (deleting) return;

    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
    >
      <DialogTitle>
        Delete Metadata
      </DialogTitle>

      <DialogContent>
        <Typography>
          Are you sure you want to
          delete metadata{" "}
          <strong>
            "{metadata?.value}"
          </strong>
          ?
        </Typography>

        <Typography
          variant="body2"
          sx={{
            mt: 2,
            color:
              "text.secondary",
          }}
        >
          This action cannot be
          undone.
        </Typography>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={
            handleClose
          }
          disabled={deleting}
        >
          Cancel
        </Button>

        <Button
          color="error"
          variant="contained"
          onClick={
            handleDelete
          }
          disabled={deleting}
        >
          {deleting
            ? "Deleting..."
            : "Delete"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default DeleteMetadataDialog;