import { useState } from "react";
import { Box } from "@mui/material";

import Sidebar from "./Sidebar";

type DashboardLayoutProps = {
  children: React.ReactNode;
};

function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleToggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F8FAFC",
      }}
    >
      <Sidebar
        open={sidebarOpen}
        onToggle={handleToggleSidebar}
      />

      <Box
        sx={{
          minHeight: "100vh",
          ml: sidebarOpen ? "260px" : "72px",
          transition: "margin-left 0.25s ease",
          overflow: "auto",
          p: 3,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

export default DashboardLayout;