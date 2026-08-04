import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Switch,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";
import userService from "../../../services/userService";
import type { User } from "../../../types/user";

type AddUserDialogProps = {
  open: boolean;
  onClose: () => void;
  role: string;
  roleId: string;
  user: User | null;
};

function AddUserDialog({
  open,
  onClose,
  role,
  roleId,
  user,
}: AddUserDialogProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setIsActive(user.isActive);
    } else {
      setName("");
      setEmail("");
      setIsActive(true);
    }
  }, [user, open]);

  const handleSubmit = async () => {
    if (!name.trim()) {
      alert("Name is required.");
      return;
    }

    if (!email.trim()) {
      alert("Email is required.");
      return;
    }

    try {
      setLoading(true);

      if (user) {
        await userService.updateUser(user.id, {
          name,
          email,
          roleId,
          isActive,
        });

        alert(`${role} updated successfully.`);
      } else {
        await userService.createUser({
          name,
          email,
          roleId,
          isActive,
        });

        alert(`${role} created successfully.`);
      }

      onClose();
    } catch (error) {
      console.error(error);
      alert(
        user
          ? "Failed to update user."
          : "Failed to create user."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {user ? `Edit ${role}` : `Add ${role}`}
      </DialogTitle>

      <DialogContent sx={{ mt: 2 }}>
        <TextField
          fullWidth
          label="Name"
          margin="normal"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <TextField
          fullWidth
          label="Email"
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <FormControlLabel
          control={
            <Switch
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
            />
          }
          label="Active"
        />
      </DialogContent>

      <DialogActions>
        <Button
          onClick={onClose}
          disabled={loading}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading
            ? user
              ? "Saving..."
              : "Creating..."
            : user
            ? "Save Changes"
            : "Create"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AddUserDialog;