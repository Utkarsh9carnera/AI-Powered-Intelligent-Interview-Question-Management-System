
import { useState } from "react";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Collapse,
  IconButton,
} from "@mui/material";
import CloudUploadRoundedIcon from "@mui/icons-material/CloudUploadRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import QuizOutlinedIcon from "@mui/icons-material/QuizOutlined";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import ExpandLessRoundedIcon from "@mui/icons-material/ExpandLessRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMore";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import PeopleOutlineRoundedIcon from "@mui/icons-material/PeopleOutlineRounded";
import QuizRoundedIcon from "@mui/icons-material/QuizRounded";
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { Menu, MenuItem } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

type SidebarProps = {
  open: boolean;
  onToggle: () => void;
};

function Sidebar({ open, onToggle }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const [settingsOpen, setSettingsOpen] = useState(
    location.pathname.startsWith("/settings")
  );

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const role = user.role || "Viewer";

  const [anchorEl, setAnchorEl] =
    useState<null | HTMLElement>(null);

  const logoutMenuOpen = Boolean(anchorEl);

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

    // Remove all temporary data from the previous session
    sessionStorage.clear();

    // Force the application to start from a completely fresh state
    window.location.replace("/");
  };

  const handleNewChat = () => {
    navigate(`/search?newChat=${Date.now()}`);
  };

  return (
    <Box
      sx={{
        width: open ? 260 : 72,
        minWidth: open ? 260 : 72,
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        bgcolor: "#FFFFFF",
        borderRight: "1px solid #E5E7EB",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        transition: "all 0.25s ease",
        zIndex: 1200,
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
        {/* Sidebar Toggle */}
        <Box
          sx={{
            display: "flex",
            justifyContent: open ? "flex-end" : "center",
            px: 1,
            pt: 2,
          }}
        >
          <IconButton
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            sx={{
              color: "#475569",
              transform: "translateX(-8px)",
            }}
          >
            <MenuRoundedIcon />
          </IconButton>
        </Box>

        <AutoStoriesIcon
          sx={{
            color: "#2563EB",
            fontSize: 36,
          }}
        />

        {open && (
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 24,
            }}
          >
            AI Interview
          </Typography>
        )}
      </Box>

      {/* Menu */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        <List sx={{ px: 2 }}>
          {/* New Chat */}
          <ListItemButton
            onClick={handleNewChat}
            sx={{
              borderRadius: 3,
              mb: 1,
              py: 1.3,
              bgcolor: "#2563EB",
              color: "#FFFFFF",
              "&:hover": {
                bgcolor: "#1D4ED8",
              },
              justifyContent: open ? "initial" : "center",
              px: open ? 2 : 1,
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: open ? 2 : 0,
                justifyContent: "center",
                color: "#FFFFFF",
              }}
            >
              <AddRoundedIcon />
            </ListItemIcon>

            {open && (
              <ListItemText
                primary="New Chat"
                sx={{
                  "& .MuiListItemText-primary": {
                    fontWeight: 600,
                  },
                }}
              />
            )}
          </ListItemButton>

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
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: open ? 2 : 0,
                justifyContent: "center",
              }}
            >
              <HomeRoundedIcon color="primary" />
            </ListItemIcon>

            {open && <ListItemText primary="Home" />}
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
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: open ? 2 : 0,
                justifyContent: "center",
              }}
            >
              <HistoryRoundedIcon />
            </ListItemIcon>

            {open && <ListItemText primary="Search History" />}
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
                justifyContent: open ? "initial" : "center",
                px: open ? 2 : 1,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: open ? 2 : 0,
                  justifyContent: "center",
                }}
              >
                <CloudUploadRoundedIcon />
              </ListItemIcon>

              {open && <ListItemText primary="Knowledge Sources" />}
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
                justifyContent: open ? "initial" : "center",
                px: open ? 2 : 1,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: open ? 2 : 0,
                  justifyContent: "center",
                }}
              >
                <QuizOutlinedIcon />
              </ListItemIcon>

              {open && <ListItemText primary="Imported Questions" />}
            </ListItemButton>
          )}

          {/* AI Interview Generator */}
          {(role === "Root" ||
            role === "Admin" ||
            role === "Question Manager") && (
            <ListItemButton
              selected={location.pathname.startsWith("/interview-generator")}
              onClick={() => navigate("/interview-generator")}
              sx={{
                borderRadius: 3,
                mb: 1,
                justifyContent: open ? "initial" : "center",
                px: open ? 2 : 1,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: open ? 2 : 0,
                  justifyContent: "center",
                }}
              >
                <AutoStoriesIcon />
              </ListItemIcon>

              {open && <ListItemText primary="AI Interview Generator" />}
            </ListItemButton>
          )}


          {/* Profile */}
          <ListItemButton
            selected={location.pathname === "/profile"}
            onClick={() => navigate("/profile")}
            sx={{
              borderRadius: 3,
              mb: 1,
              justifyContent: open ? "initial" : "center",
              px: open ? 2 : 1,
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: open ? 2 : 0,
                justifyContent: "center",
              }}
            >
              <PersonOutlineRoundedIcon />
            </ListItemIcon>

            {open && <ListItemText primary="Profile" />}
          </ListItemButton>

          {/* Settings */}
          {role !== "Viewer" && open && (
            <>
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
                <List disablePadding sx={{ pl: 1 }}>
                  {/* Manage Admins */}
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

                  {/* Manage Question Managers */}
                  {(role === "Root" || role === "Admin") && (
                    <ListItemButton
                      selected={location.pathname === "/settings/question-managers"}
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

                  {/* Manage Viewers */}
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

                  {/* Manage Questions */}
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

                  {/* Manage Metadata */}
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
            </>
          )}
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
          <ListItemIcon
            sx={{
              minWidth: 0,
              mr: open ? 2 : 0,
              justifyContent: "center",
            }}
          >
            <LogoutRoundedIcon />
          </ListItemIcon>

          {open && <ListItemText primary="Logout" />}

          {open && <ExpandMoreRoundedIcon />}
        </ListItemButton>

        <Menu
          anchorEl={anchorEl}
          open={logoutMenuOpen}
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
                boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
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
              <LogoutRoundedIcon color="error" />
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

              <Typography variant="caption" color="text.secondary">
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