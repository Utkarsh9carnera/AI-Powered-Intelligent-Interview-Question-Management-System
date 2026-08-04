import { useEffect, useState } from "react";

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

import type { Metadata } from "../../types/metadata";
import type { UpdateMetadataRequest } from "../../types/metadata";

type Props = {
  open: boolean;

  metadata?: Metadata;

  onClose: () => void;

  onSave: (
    data: UpdateMetadataRequest
  ) => Promise<void>;
};

function EditMetadataDialog({
  open,
  metadata,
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

  useEffect(() => {
    if (metadata) {
      setType(metadata.type);
      setValue(metadata.value);
      setDescription(
        metadata.description ?? ""
      );
    }
  }, [metadata]);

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

        onClose();
      } finally {
        setSaving(false);
      }
    };

  return (
    <Dialog
      open={open}
      onClose={
        saving
          ? undefined
          : onClose
      }
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        Edit Metadata
      </DialogTitle>

      <DialogContent>
        <Stack
          spacing={3}
          sx={{
            mt: 2,
          }}
        >
          <FormControl
            fullWidth
            required
          >
            <InputLabel>
              Type
            </InputLabel>

            <Select
              value={type}
              label="Type"
              onChange={(e) =>
                setType(
                  e.target.value
                )
              }
            >
              <MenuItem value="Topic">
                Topic
              </MenuItem>

              <MenuItem value="Difficulty">
                Difficulty
              </MenuItem>

              <MenuItem value="Organization">
                Organization
              </MenuItem>

              <MenuItem value="Programming Language">
                Programming Language
              </MenuItem>

              <MenuItem value="Experience Level">
                Experience Level
              </MenuItem>

              <MenuItem value="Technology">
                Technology
              </MenuItem>
                            <MenuItem value="Department">
                Department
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
          onClick={onClose}
          disabled={saving}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
          disabled={
            saving ||
            !type.trim() ||
            !value.trim()
          }
        >
          {saving
            ? "Updating..."
            : "Update"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default EditMetadataDialog;