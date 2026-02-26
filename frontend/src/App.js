import React from "react";
import { Routes, Route } from "react-router-dom";
import StudentLayout from "./components/layout/StudentLayout";
import StudentDashboardHome from "./components/dashboard/StudentDashboardHome";
import StudentDiscoverAlumni from "./pages/StudentDiscoverAlumni";
import StudentMentorship from "./pages/StudentMentorship";
import StudentSkillTrends from "./pages/StudentSkillTrends";
import StudentProfile from "./pages/StudentProfile";
import AlumniDetails from "./pages/AlumniDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<StudentLayout />}>
        <Route index element={<StudentDashboardHome />} />
        <Route path="alumni" element={<StudentDiscoverAlumni />} />
        <Route path="alumni/:id" element={<AlumniDetails />} />
        <Route path="mentorship" element={<StudentMentorship />} />
        <Route path="skills" element={<StudentSkillTrends />} />
        <Route path="profile" element={<StudentProfile />} />
      </Route>
    </Routes>
  );
}

export default App;