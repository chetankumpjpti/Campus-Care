
import React from "react";
import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";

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

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      // Public Routes
      {
        index: true,
        element: <Home />
      },
      {
        path: "login",
        element: <Login />
      },
      {
        path: "register",
        element: <Register />
      },

      // Admin Protected Route
      {
        element: <ProtectedRoute allowedRoles={["admin"]} />,
        children: [
          {
            path: "admin/dashboard",
            element: <Dashboard />
          }
        ]
      },

      // Student Protected Route
      {
        element: <ProtectedRoute allowedRoles={["student"]} />,
        children: [
          {
            path: "student/dashboard",
            element: <StudentDashboard />
          }
        ]
      },

      // Staff Protected Route
      {
        element: <ProtectedRoute allowedRoles={["staff"]} />,
        children: [
          {
            path: "staff/dashboard",
            element: <StaffDashboard />
          }
        ]
      },

      // 404 Route
      {
        path: "*",
        element: <NotFound />
      }
    ]
  }
]);

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;
