import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

import Dashboard from "./components/Dashboard";
import ChildRegistration from "./components/ChildRegistration";
import RehabilitationTracking from "./components/RehabilitationTracking";
import EducationEnrollment from "./components/EducationEnrollment";
import Donations from "./components/Donations";
import Contact from "./components/Contact";
import Login from "./components/Login";

// Protected Route Component
function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <ProtectedRoute>
            <>
              <Navbar />
              <Dashboard />
            </>
          </ProtectedRoute>
        } />
        <Route path="/register" element={
          <ProtectedRoute>
            <>
              <Navbar />
              <ChildRegistration />
            </>
          </ProtectedRoute>
        } />
        <Route path="/rehabilitation" element={
          <ProtectedRoute>
            <>
              <Navbar />
              <RehabilitationTracking />
            </>
          </ProtectedRoute>
        } />
        <Route path="/education" element={
          <ProtectedRoute>
            <>
              <Navbar />
              <EducationEnrollment />
            </>
          </ProtectedRoute>
        } />
        <Route path="/donations" element={
          <ProtectedRoute>
            <>
              <Navbar />
              <Donations />
            </>
          </ProtectedRoute>
        } />
        <Route path="/contact" element={
          <ProtectedRoute>
            <>
              <Navbar />
              <Contact />
            </>
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;