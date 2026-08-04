import { useState } from "react";

import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Collapse,
} from "@mui/material";
import CloudUploadRoundedIcon from "@mui/icons-material/CloudUploadRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import QuizOutlinedIcon from "@mui/icons-material/QuizOutlined";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import ExpandLessRoundedIcon from "@mui/icons-material/ExpandLessRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import PeopleOutlineRoundedIcon from "@mui/icons-material/PeopleOutlineRounded";
import QuizRoundedIcon from "@mui/icons-material/QuizRounded";
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import { Menu, MenuItem } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";



function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [settingsOpen, setSettingsOpen] = useState(
    location.pathname.startsWith("/settings")
  );

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const role = user.role || "Viewer";
const [anchorEl, setAnchorEl] =
  useState<null | HTMLElement>(null);

const open = Boolean(anchorEl);

const handleLogoutClick = (
  event: React.MouseEvent<HTMLElement>
) => {
  setAnchorEl(event.currentTarget);
};

const handleClose = () => {
  setAnchorEl(null);
};
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <Box
  sx={{
    width: 260,
    minWidth: 260,
    height: "100vh",
    position: "fixed",
    top: 0,
    left: 0,
    bgcolor: "#FFFFFF",
    borderRight: "1px solid #E5E7EB",
    display: "flex",
    flexDirection: "column",
  }}
>
      {/* Logo */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          px: 3,
          py: 4,
          cursor: "pointer",
        }}
        onClick={() => navigate("/dashboard")}
      >
        <AutoStoriesIcon
          sx={{
            color: "#2563EB",
            fontSize: 36,
          }}
        />

        <Typography
          sx={{
            fontWeight: 700,
            fontSize: 24,
          }}
        >
          AI Interview
        </Typography>
      </Box>

      {/* Menu */}
      {/* Menu */}
<Box
  sx={{
    flex: 1,
    overflowY: "auto",
    overflowX: "hidden",
  }}
>
<List sx={{ px: 2 }}>
        {/* Home */}
        <ListItemButton
          selected={location.pathname === "/dashboard"}
          onClick={() => navigate("/dashboard")}
          sx={{
            borderRadius: 3,
            mb: 1,
            py: 1.4,
          }}
        >
          <ListItemIcon>
            <HomeRoundedIcon color="primary" />
          </ListItemIcon>

          <ListItemText primary="Home" />
        </ListItemButton>

        {/* Search History */}
        <ListItemButton
          selected={location.pathname === "/search-history"}
          onClick={() => navigate("/search-history")}
          sx={{
            borderRadius: 3,
            mb: 1,
          }}
        >
          <ListItemIcon>
            <HistoryRoundedIcon />
          </ListItemIcon>

          <ListItemText primary="Search History" />
        </ListItemButton>
{/* Knowledge Sources */}
{(role === "Root" ||
  role === "Admin" ||
  role === "Question Manager") && (
  <ListItemButton
    selected={location.pathname === "/knowledge-sources"}
    onClick={() => navigate("/knowledge-sources")}
    sx={{
      borderRadius: 3,
      mb: 1,
    }}
  >
    <ListItemIcon>
      <CloudUploadRoundedIcon />
    </ListItemIcon>

    <ListItemText primary="Knowledge Sources" />
  </ListItemButton>
)}
{/* Imported Questions */}
{(role === "Root" ||
  role === "Admin" ||
  role === "Question Manager") && (
  <ListItemButton
    selected={location.pathname === "/imported-questions"}
    onClick={() => navigate("/imported-questions")}
    sx={{
      borderRadius: 3,
      mb: 1,
    }}
  >
    <ListItemIcon>
    <QuizOutlinedIcon />
</ListItemIcon>

    <ListItemText primary="Imported Questions" />
  </ListItemButton>
)}
        {/* Profile */}
        <ListItemButton
          selected={location.pathname === "/profile"}
          onClick={() => navigate("/profile")}
          sx={{
            borderRadius: 3,
            mb: 1,
          }}
        >
          <ListItemIcon>
            <PersonOutlineRoundedIcon />
          </ListItemIcon>

          <ListItemText primary="Profile" />
        </ListItemButton>

        {/* Settings */}
        <ListItemButton
          onClick={() => setSettingsOpen(!settingsOpen)}
          selected={location.pathname.startsWith("/settings")}
          sx={{
            borderRadius: 3,
            mb: 1,
          }}
        >
          <ListItemIcon>
            <SettingsOutlinedIcon />
          </ListItemIcon>

          <ListItemText primary="Settings" />

          {settingsOpen ? (
            <ExpandLessRoundedIcon />
          ) : (
            <ExpandMoreRoundedIcon />
          )}
        </ListItemButton>

        <Collapse in={settingsOpen} timeout="auto" unmountOnExit>
          <List
            disablePadding
            sx={{
              pl: 1,
            }}
          >
            {role === "Root" && (
              <ListItemButton
                selected={location.pathname === "/settings/admins"}
                onClick={() => navigate("/settings/admins")}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  py: 0.7,
                  minHeight: 40,
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <AdminPanelSettingsRoundedIcon fontSize="small" />
                </ListItemIcon>

                <ListItemText
                  primary="Manage Admins"
                  sx={{
                    "& .MuiListItemText-primary": {
                      fontSize: 14,
                    },
                  }}
                />
              </ListItemButton>
            )}

            {(role === "Root" || role === "Admin") && (
              <ListItemButton
                selected={
                  location.pathname === "/settings/question-managers"
                }
                onClick={() => navigate("/settings/question-managers")}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  py: 0.7,
                  minHeight: 40,
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <GroupsRoundedIcon fontSize="small" />
                </ListItemIcon>

                <ListItemText
                  primary="Manage Question Managers"
                  sx={{
                    "& .MuiListItemText-primary": {
                      fontSize: 14,
                    },
                  }}
                />
              </ListItemButton>
            )}

            {(role === "Root" || role === "Admin") && (
              <ListItemButton
                selected={location.pathname === "/settings/viewers"}
                onClick={() => navigate("/settings/viewers")}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  py: 0.7,
                  minHeight: 40,
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <PeopleOutlineRoundedIcon fontSize="small" />
                </ListItemIcon>

                <ListItemText
                  primary="Manage Viewers"
                  sx={{
                    "& .MuiListItemText-primary": {
                      fontSize: 14,
                    },
                  }}
                />
              </ListItemButton>
            )}

            {(role === "Root" ||
              role === "Admin" ||
              role === "Question Manager") && (
              <ListItemButton
                selected={location.pathname === "/settings/questions"}
                onClick={() => navigate("/settings/questions")}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  py: 0.7,
                  minHeight: 40,
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <QuizRoundedIcon fontSize="small" />
                </ListItemIcon>

                <ListItemText
                  primary="Manage Questions"
                  sx={{
                    "& .MuiListItemText-primary": {
                      fontSize: 14,
                    },
                  }}
                />
              </ListItemButton>
            )}

            {(role === "Root" ||
              role === "Admin" ||
              role === "Question Manager") && (
              <ListItemButton
                selected={location.pathname === "/settings/metadata"}
                onClick={() => navigate("/settings/metadata")}
                sx={{
                  borderRadius: 2,
                  py: 0.7,
                  minHeight: 40,
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <CategoryRoundedIcon fontSize="small" />
                </ListItemIcon>

                <ListItemText
                  primary="Manage Metadata"
                  sx={{
                    "& .MuiListItemText-primary": {
                      fontSize: 14,
                    },
                  }}
                />
              </ListItemButton>
            )}
          </List>
        </Collapse>
</List>
</Box>

<Divider />

      {/* Logout */}
      <Box
  sx={{
    mt: "auto",
    p: 2,
  }}
>
        <ListItemButton
  onClick={handleLogoutClick}
  sx={{
    borderRadius: 3,
  }}
>
  <ListItemIcon>
    <LogoutRoundedIcon />
  </ListItemIcon>

  <ListItemText primary="Logout" />

  <ExpandMoreRoundedIcon />
</ListItemButton>
<Menu
  anchorEl={anchorEl}
  open={open}
  onClose={handleClose}
  anchorOrigin={{
    vertical: "top",
    horizontal: "right",
  }}
  transformOrigin={{
    vertical: "bottom",
    horizontal: "right",
  }}
  slotProps={{
    paper: {
      sx: {
        width: 220,
        borderRadius: 3,
        mt: -1,
        boxShadow:
          "0 8px 24px rgba(0,0,0,0.12)",
      },
    },
  }}
>
  <MenuItem
    onClick={() => {
      handleClose();
      handleLogout();
    }}
    sx={{
      py: 1.5,
    }}
  >
    <ListItemIcon>
      <LogoutRoundedIcon
        color="error"
      />
    </ListItemIcon>

    <Box>
      <Typography
        sx={{
          color: "error",
          fontWeight: 600,
        }}
      >
        Logout
      </Typography>

      <Typography
        variant="caption"
        color="text.secondary"
      >
        Sign out from your account
      </Typography>
    </Box>
  </MenuItem>
</Menu>
      </Box>
    </Box>
  );
}

export default Sidebar;