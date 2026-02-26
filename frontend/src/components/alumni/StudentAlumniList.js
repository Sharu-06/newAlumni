import React, { useState } from "react";
import {
  Typography,
  TextField,
  Grid,
  Paper,
  Button
} from "@mui/material";

function StudentAlumniList() {
  const [search, setSearch] = useState("");

  const alumni = [
    { name: "Arun Kumar", company: "TCS", role: "Software Engineer" },
    { name: "Priya S", company: "Infosys", role: "Data Analyst" },
    { name: "Rahul M", company: "Amazon", role: "Cloud Engineer" }
  ];

  const filtered = alumni.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Discover Alumni
      </Typography>

      <TextField
        label="Search Alumni"
        fullWidth
        sx={{ mb: 3 }}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Grid container spacing={3}>
        {filtered.map((a, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6">{a.name}</Typography>
              <Typography>{a.company}</Typography>
              <Typography>{a.role}</Typography>
              <Button
                sx={{ mt: 2 }}
                variant="contained"
                onClick={() => alert("Request Sent!")}
              >
                Request Mentorship
              </Button>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </>
  );
}

export default StudentAlumniList;