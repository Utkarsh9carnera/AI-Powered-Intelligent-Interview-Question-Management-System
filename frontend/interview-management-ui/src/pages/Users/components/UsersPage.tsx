import { useEffect, useMemo, useState } from "react";

import {
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import userService from "../../../services/userService";
import UserFilters from "../../../components/users/UserFilters";
import UserStatistics from "../../../components/users/UserStatistics";
import UserTable from "../../../components/users/UserTable";
import AddUserDialog from "./AddUserDialog";

import { useUsers } from "../../../hooks/useUsers";
import roleService from "../../../services/roleService";

import type { User, UserQuery } from "../../../types/user";
import type { Role } from "../../../types/role";

type UsersPageProps = {
  title: string;
  description: string;
  buttonText: string;
  roleName: string;
};

function UsersPage({
  title,
  description,
  buttonText,
  roleName,
}: UsersPageProps) {
  const [userSearch, setUserSearch] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [roles, setRoles] = useState<Role[]>([]);
  const [rolesLoading, setRolesLoading] = useState(true);

  useEffect(() => {
    const loadRoles = async () => {
      try {
        const response = await roleService.getRoles();
        setRoles(response.data);
      } finally {
        setRolesLoading(false);
      }
    };

    loadRoles();
  }, []);

  const roleId = useMemo(() => {
    return (
      roles.find((role) => role.roleName === roleName)?.id ?? ""
    );
  }, [roles, roleName]);

  const query = useMemo<UserQuery>(
    () => ({
      search: userSearch,
      roleId,
      isActive: undefined,
      page: 1,
      pageSize: 10,
      sortBy: "createdDate",
      sortDirection: "desc",
    }),
    [userSearch, roleId]
  );

  const {
    users,
    totalCount,
    loading,
    error,
  } = useUsers(query);
  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setOpenDialog(true);
};
const handleDelete = async (user: User) => {
  const confirmed = window.confirm(
    `Are you sure you want to deactivate ${user.name}?`
  );

  if (!confirmed) return;

  try {
    await userService.deleteUser(user.id);

    alert("User deactivated successfully.");

    window.location.reload();
  } catch (error) {
    console.error(error);
    alert("Failed to deactivate user.");
  }
};
  const activeUsers = users.filter(
    (user) => user.isActive
  ).length;

  const inactiveUsers = users.filter(
    (user) => !user.isActive
  ).length;

  const newThisMonth = users.filter((user) => {
    const created = new Date(user.createdAt);
    const today = new Date();

    return (
      created.getMonth() === today.getMonth() &&
      created.getFullYear() === today.getFullYear()
    );
  }).length;

  if (rolesLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 8,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      {/* Header */}
      <Stack
        sx={{
          flexDirection: "row",
          justifyContent: "space-between",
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
            {title}
          </Typography>

          <Typography color="text.secondary">
            {description}
          </Typography>
        </Box>

        <Button
          variant="contained"
          onClick={() => {
    setSelectedUser(null);
    setOpenDialog(true);
}}
          sx={{
            textTransform: "none",
            px: 4,
            height: 44,
            borderRadius: 2,
            fontWeight: 600,
          }}
        >
          {buttonText}
        </Button>
      </Stack>

      {/* Statistics */}
      <UserStatistics
        total={totalCount}
        active={activeUsers}
        inactive={inactiveUsers}
        newThisMonth={newThisMonth}
      />

      {/* Filters */}
      <Box sx={{ mt: 3 }}>
        <UserFilters
          search={userSearch}
          onSearchChange={setUserSearch}
        />
      </Box>

      {/* Loading */}
      {loading && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 5,
          }}
        >
          <CircularProgress />
        </Box>
      )}

      {/* Error */}
      {!loading && error && (
        <Typography
          sx={{
            mt: 3,
            color: "error.main",
          }}
        >
          {error}
        </Typography>
      )}

      {/* Table */}
      {!loading && !error && (
        <Box sx={{ mt: 3 }}>
          <UserTable
  users={users}
  onEdit={handleEdit}
  onDelete={handleDelete}
/>
        </Box>
      )}

      {/* Add User Dialog */}
      <AddUserDialog
    open={openDialog}
    onClose={() => {
        setOpenDialog(false);
        setSelectedUser(null);
    }}
    role={roleName}
    roleId={roleId}
    user={selectedUser}
/>
    </Box>
  );
}

export default UsersPage;