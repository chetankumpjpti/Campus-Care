
import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./routes/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import StudentDashboard from "./pages/StudentDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import NotFound from "./pages/NotFound";
import SubmitComplaint from "./pages/SubmitComplaint";
import ComplaintDetails from "./pages/ComplaintDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      // Public Routes
      {
        index: true,
        element: <Home />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },

      // Admin Protected Routes
      {
        element: <ProtectedRoute allowedRoles={["admin"]} />,
        children: [
          {
            path: "admin/dashboard",
            element: <Dashboard />,
          },
          {
            path: "admin/complaint/:id",
            element: <ComplaintDetails />,
          },
        ],
      },

      // Student Protected Routes
      {
        element: <ProtectedRoute allowedRoles={["student"]} />,
        children: [
          {
            path: "student/dashboard",
            element: <StudentDashboard />,
          },
          {
            path: "student/submit-complaint",
            element: <SubmitComplaint />,
          },
          {
            path: "student/complaint/:id",
            element: <ComplaintDetails />,
          },
        ],
      },

      // Staff Protected Routes
      {
        element: <ProtectedRoute allowedRoles={["staff"]} />,
        children: [
          {
            path: "staff/dashboard",
            element: <StaffDashboard />,
          },
        ],
      },

      // 404 Route
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;
