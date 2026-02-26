import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import {
  Typography,
  Paper,
  Chip,
  Grid,
  Button
} from "@mui/material";

function AlumniDetails() {
  const { id } = useParams();
  const [alumni, setAlumni] = useState(null);

  useEffect(() => {
    axios.get("/data/alumni.json")
      .then(res => {
        const found = res.data.find(a => a.id === parseInt(id));
        setAlumni(found);
      });
  }, [id]);

  if (!alumni) return <Typography>Loading...</Typography>;

  return (
    <>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        {alumni.name}
      </Typography>

      <Typography variant="h6" color="text.secondary">
        {alumni.role} at {alumni.company}
      </Typography>

      <Typography sx={{ mt: 2 }}>
        🎓 Batch: {alumni.batch}
      </Typography>

      <Typography sx={{ mt: 1 }}>
        🏆 Badges Earned: {alumni.badges}
      </Typography>

      <Typography variant="h6" sx={{ mt: 4 }}>
        Skills
      </Typography>

      {alumni.skills.map(skill => (
        <Chip key={skill} label={skill} sx={{ mr: 1, mt: 1 }} />
      ))}

      <Typography variant="h6" sx={{ mt: 4 }}>
        Career Timeline
      </Typography>

      <Grid container spacing={2} sx={{ mt: 1 }}>
        {alumni.career.map((c, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Paper sx={{ p: 2 }}>
              <Typography fontWeight="bold">{c.year}</Typography>
              <Typography>{c.role}</Typography>
              <Typography color="text.secondary">
                {c.company}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Button variant="contained" sx={{ mt: 4 }}>
        Request Mentorship
      </Button>
    </>
  );
}

export default AlumniDetails;