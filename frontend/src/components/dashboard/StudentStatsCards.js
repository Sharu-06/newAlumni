import React from "react";
import { Grid, Paper, Typography } from "@mui/material";

function StudentStatsCards() {
  const stats = [
    { title: "Available Alumni", value: 120 },
    { title: "Mentorship Requests", value: 4 },
    { title: "Trending Skills", value: 8 },
    { title: "Badges Earned", value: 2 }
  ];

  return (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      {stats.map((stat) => (
        <Grid item xs={12} md={3} key={stat.title}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5">{stat.value}</Typography>
            <Typography color="text.secondary">
              {stat.title}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}

export default StudentStatsCards;