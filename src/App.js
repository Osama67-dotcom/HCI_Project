"use client"

import React from "react"
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import { DataProvider } from "./context/DataContext"
import { AuthContext } from "./context/AuthContext"

// Pages
import LoginPage from "./pages/LoginPage"
import SignUpPage from "./pages/SignUpPage"
import ProfileSetupPage from "./pages/ProfileSetupPage"

// Child Dashboard
import ChildDashboard from "./pages/child/ChildDashboard"
import TimelineView from "./pages/child/TimelineView"
import QuizPage from "./pages/child/QuizPage"
import StoriesPage from "./pages/child/StoriesPage"
import PuzzlesPage from "./pages/child/PuzzlesPage"
import ProgressPage from "./pages/child/ProgressPage"
import FriendsPage from "./pages/child/FriendsPage"

// Parent Dashboard
import ParentDashboard from "./pages/parent/ParentDashboard"
import ChildProgressPage from "./pages/parent/ChildProgressPage"
import ScreenTimeSettingsPage from "./pages/parent/ScreenTimeSettingsPage"
import ParentalControlsPage from "./pages/parent/ParentalControlsPage"

// Teacher Dashboard
import TeacherDashboard from "./pages/teacher/TeacherDashboard"
import CreateAssignmentPage from "./pages/teacher/CreateAssignmentPage"
import ClassProgressPage from "./pages/teacher/ClassProgressPage"
import StudentAssessmentPage from "./pages/teacher/StudentAssessmentPage"

// Protected Route Component
const ProtectedRoute = ({ children, requiredRole }) => {
  const { user } = React.useContext(AuthContext)

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (requiredRole && user.userType !== requiredRole) {
    return <Navigate to="/login" replace />
  }

  return children
}


function App() {
  return (
    <Router>
      <AuthProvider>
        <DataProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/setup-profile" element={<ProfileSetupPage />} />

            {/* Child Routes */}
            <Route
              path="/child/dashboard"
              element={
                <ProtectedRoute requiredRole="child">
                  <ChildDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/child/timeline"
              element={
                <ProtectedRoute requiredRole="child">
                  <TimelineView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/child/quiz"
              element={
                <ProtectedRoute requiredRole="child">
                  <QuizPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/child/stories"
              element={
                <ProtectedRoute requiredRole="child">
                  <StoriesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/child/puzzles"
              element={
                <ProtectedRoute requiredRole="child">
                  <PuzzlesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/child/progress"
              element={
                <ProtectedRoute requiredRole="child">
                  <ProgressPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/child/friends"
              element={
                <ProtectedRoute requiredRole="child">
                  <FriendsPage />
                </ProtectedRoute>
              }
            />

            {/* Parent Routes */}
            <Route
              path="/parent/dashboard"
              element={
                <ProtectedRoute requiredRole="parent">
                  <ParentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/parent/progress"
              element={
                <ProtectedRoute requiredRole="parent">
                  <ChildProgressPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/parent/screen-time"
              element={
                <ProtectedRoute requiredRole="parent">
                  <ScreenTimeSettingsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/parent/controls"
              element={
                <ProtectedRoute requiredRole="parent">
                  <ParentalControlsPage />
                </ProtectedRoute>
              }
            />

            {/* Teacher Routes */}
            <Route
              path="/teacher/dashboard"
              element={
                <ProtectedRoute requiredRole="teacher">
                  <TeacherDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/assign"
              element={
                <ProtectedRoute requiredRole="teacher">
                  <CreateAssignmentPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/progress"
              element={
                <ProtectedRoute requiredRole="teacher">
                  <ClassProgressPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/assessment"
              element={
                <ProtectedRoute requiredRole="teacher">
                  <StudentAssessmentPage />
                </ProtectedRoute>
              }
            />

            {/* Catch All */}
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </DataProvider>
      </AuthProvider>
    </Router>
  )
}

export default App
