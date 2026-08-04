import { useState } from "react";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";

import type { CreateMetadataRequest } from "../../types/metadata";

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (
    data: CreateMetadataRequest
  ) => Promise<void>;
};

function AddMetadataDialog({
  open,
  onClose,
  onSave,
}: Props) {
  const [type, setType] =
    useState("");

  const [value, setValue] =
    useState("");

  const [
    description,
    setDescription,
  ] = useState("");

  const [saving, setSaving] =
    useState(false);

  const resetForm = () => {
    setType("");
    setValue("");
    setDescription("");
  };

  const handleClose = () => {
    if (saving) return;

    resetForm();
    onClose();
  };

  const handleSave =
    async () => {
      if (
        !type.trim() ||
        !value.trim()
      )
        return;

      try {
        setSaving(true);

        await onSave({
          type: type.trim(),
          value: value.trim(),
          description:
            description.trim(),
        });

        resetForm();
        onClose();
      } finally {
        setSaving(false);
      }
    };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        Add Metadata
      </DialogTitle>

      <DialogContent>
        <Stack
          spacing={3}
          sx={{
            mt: 2,
          }}
        >
          <FormControl fullWidth required>
  <InputLabel>
    Type
  </InputLabel>

  <Select
  value={type}
  label="Type"
  onChange={(e) =>
    setType(e.target.value)
  }
>
  <MenuItem value="Organization">
    Organization
  </MenuItem>

  <MenuItem value="Manager (DM)">
    Manager (DM)
  </MenuItem>

  <MenuItem value="Programming Language">
    Programming Language
  </MenuItem>

  <MenuItem value="Framework">
    Framework
  </MenuItem>

  <MenuItem value="Concept">
    Concept
  </MenuItem>

  <MenuItem value="Difficulty">
    Difficulty
  </MenuItem>

  <MenuItem value="Library">
    Library
  </MenuItem>
</Select>
</FormControl>

          <TextField
            label="Value"
            required
            fullWidth
            value={value}
            onChange={(e) =>
              setValue(
                e.target.value
              )
            }
          />

          <TextField
            label="Description"
            fullWidth
            multiline
            rows={3}
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={
            handleClose
          }
          disabled={saving}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={
            handleSave
          }
          disabled={
            saving ||
            !type.trim() ||
            !value.trim()
          }
        >
          {saving
            ? "Creating..."
            : "Create"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AddMetadataDialog;