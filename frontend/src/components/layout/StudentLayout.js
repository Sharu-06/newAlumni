import React from "react";
import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";
import StudentSidebar from "./StudentSidebar";
import StudentNavbar from "./StudentNavbar";

function StudentLayout() {
  return (
    <Box sx={{ display: "flex" }}>
      <StudentSidebar />
      <Box sx={{ flexGrow: 1 }}>
        <StudentNavbar />
        <Box sx={{ p: 4, backgroundColor: "#f4f6f9", minHeight: "100vh" }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

export default StudentLayout;