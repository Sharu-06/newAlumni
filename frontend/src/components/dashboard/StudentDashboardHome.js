import React from "react";
import { Typography } from "@mui/material";
import StudentStatsCards from "./StudentStatsCards";

function StudentDashboardHome() {
  return (
    <>
      <Typography variant="h4" gutterBottom>
        Welcome, Student 👋
      </Typography>

      <StudentStatsCards />
    </>
  );
}

export default StudentDashboardHome;