import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";

function StudentNavbar() {
  const handleLogout = () => {
    alert("Logged Out!");
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: "#ffffff", color: "#000" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6">Student Dashboard</Typography>
        <Button variant="contained" color="error" onClick={handleLogout}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default StudentNavbar;